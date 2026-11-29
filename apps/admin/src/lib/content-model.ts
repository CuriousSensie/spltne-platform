/** Pure helpers for the content editor: schema walking, immutable updates, summaries and search. */
export interface JsonSchema {
  type?: string | string[];
  properties?: Record<string, JsonSchema>;
  required?: string[];
  items?: JsonSchema;
  maxLength?: number;
  maxItems?: number;
  label?: string;
  kind?: string;
}

export type Path = ReadonlyArray<string | number>;

export const typeOf = (s: JsonSchema): string => (Array.isArray(s.type) ? (s.type[0] ?? "string") : (s.type ?? "string"));
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export function blank(s: JsonSchema): unknown {
  switch (typeOf(s)) {
    case "object": {
      const out: Record<string, unknown> = {};
      for (const key of s.required ?? []) out[key] = blank(s.properties?.[key] ?? {});
      return out;
    }
    case "array": return [];
    case "number": case "integer": return 0;
    case "boolean": return false;
    default: return "";
  }
}

/** Friendly names for the fields of the built-in `title()` and `image()` helpers. */
const FIELD_LABELS: Record<string, Record<string, string>> = {
  title: { before: "Text", em: "Highlighted text (italic)", after: "Text after highlight" },
  image: { src: "Image URL", alt: "Alt text (describes the image)" },
};

export const childLabel = (parent: JsonSchema, key: string, child: JsonSchema): string =>
  child.label ?? FIELD_LABELS[parent.kind ?? ""]?.[key] ?? key;

/** Immutable update at `path`. Emptied optional strings are removed so the site can skip rendering them. */
export function setIn(schema: JsonSchema, value: unknown, path: Path, next: unknown): unknown {
  const [head, ...rest] = path;
  if (head === undefined) return next;
  if (typeof head === "number") {
    const arr = Array.isArray(value) ? [...(value as unknown[])] : [];
    arr[head] = setIn(schema.items ?? {}, arr[head], rest, next);
    return arr;
  }
  const obj: Record<string, unknown> = { ...(isRecord(value) ? value : {}) };
  const updated = setIn(schema.properties?.[head] ?? {}, obj[head], rest, next);
  const required = (schema.required ?? []).includes(head);
  if (!required && (updated === "" || updated === undefined)) delete obj[head];
  else obj[head] = updated;
  return obj;
}

/** JSON with sorted keys, so "did anything change" ignores key order the server may normalise. */
export function stable(value: unknown): string {
  return JSON.stringify(value, (_k, v: unknown) =>
    isRecord(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b))) : v,
  ) ?? "null";
}

const PREFERRED = ["name", "title", "heading", "question", "label", "eyebrow", "text"];

/** One line that tells list items apart: the first meaningful text inside the item. */
export function summaryOf(schema: JsonSchema, value: unknown): string {
  switch (typeOf(schema)) {
    case "string":
      return typeof value === "string" ? value.trim() : "";
    case "object": {
      if (!isRecord(value)) return "";
      if (schema.kind === "title") return [value.before, value.em, value.after].filter((p): p is string => typeof p === "string" && p !== "").join("");
      if (schema.kind === "image") return typeof value.alt === "string" ? value.alt : "";
      const keys = Object.keys(schema.properties ?? {});
      const ordered = [...PREFERRED.filter((k) => keys.includes(k)), ...keys.filter((k) => !PREFERRED.includes(k))];
      for (const key of ordered) {
        const child = schema.properties?.[key];
        if (!child) continue;
        const found = summaryOf(child, value[key]);
        if (found) return found;
      }
      return "";
    }
    default:
      return "";
  }
}

/** Singular name for list items ("Feature"), from the item schema's own label. */
export const itemLabel = (schema: JsonSchema): string => schema.items?.label ?? "Item";

export function countFields(schema: JsonSchema): number {
  switch (typeOf(schema)) {
    case "object": return Object.values(schema.properties ?? {}).reduce((n, c) => n + countFields(c), 0);
    case "array": return 1;
    default: return 1;
  }
}

export interface Leaf {
  path: Path;
  schema: JsonSchema;
  label: string;
  crumbs: string[];
  text: string;
}

/** Every single text/number/boolean field with its breadcrumb, used by the "find a field" search. */
export function collectLeaves(schema: JsonSchema, value: unknown, path: Path, crumbs: string[], out: Leaf[], label = ""): Leaf[] {
  switch (typeOf(schema)) {
    case "object": {
      const obj = isRecord(value) ? value : {};
      const here = label && path.length > 0 ? [...crumbs, label] : crumbs;
      for (const [key, child] of Object.entries(schema.properties ?? {})) {
        collectLeaves(child, obj[key], [...path, key], here, out, childLabel(schema, key, child));
      }
      return out;
    }
    case "array": {
      const arr = Array.isArray(value) ? (value as unknown[]) : [];
      const item = schema.items ?? {};
      const here = [...crumbs, label];
      arr.forEach((v, i) => {
        const name = `${itemLabel(schema)} ${i + 1}`;
        if (typeOf(item) === "object") collectLeaves(item, v, [...path, i], [...here, name], out, "");
        else collectLeaves(item, v, [...path, i], here, out, name);
      });
      return out;
    }
    default:
      out.push({ path, schema, label, crumbs, text: typeof value === "string" ? value : "" });
      return out;
  }
}

export function matchesQuery(leaf: Leaf, query: string): boolean {
  const hay = [...leaf.crumbs, leaf.label, leaf.text].join(" ").toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
}

/**
 * Make a stored draft fit the current schema: keys the schema no longer knows are dropped and missing or
 * wrongly-typed values fall back to `defaults`. Partner edits that still fit are kept. Without this a draft
 * saved before a schema change keeps its removed keys, and the strict validator then refuses every save.
 */
export function conformToSchema(schema: JsonSchema, value: unknown, defaults: unknown): unknown {
  switch (typeOf(schema)) {
    case "object": {
      const props = schema.properties;
      if (!props) return isRecord(value) ? value : defaults;
      const src = isRecord(value) ? value : {};
      const def = isRecord(defaults) ? defaults : {};
      const out: Record<string, unknown> = {};
      for (const [key, child] of Object.entries(props)) {
        const next = conformToSchema(child, src[key], def[key]);
        if (next !== undefined) out[key] = next;
      }
      return out;
    }
    case "array": {
      if (!Array.isArray(value)) return defaults;
      const defItems = Array.isArray(defaults) ? defaults : [];
      return value.map((item, i) => conformToSchema(schema.items ?? {}, item, defItems[i]));
    }
    case "string": return typeof value === "string" ? value : defaults;
    case "number": case "integer": return typeof value === "number" ? value : defaults;
    case "boolean": return typeof value === "boolean" ? value : defaults;
    default: return value === undefined ? defaults : value;
  }
}
