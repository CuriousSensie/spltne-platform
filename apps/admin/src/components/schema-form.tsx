"use client";

/** Renders an edit form from the JSON Schema a site's `defineContent` produced. */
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

const typeOf = (s: JsonSchema): string => (Array.isArray(s.type) ? (s.type[0] ?? "string") : (s.type ?? "string"));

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

type Props = { schema: JsonSchema; value: unknown; onChange: (v: unknown) => void; name: string };

export function SchemaField({ schema, value, onChange, name }: Props) {
  const label = schema.label ?? name;
  switch (typeOf(schema)) {
    case "object": {
      const obj = (value ?? {}) as Record<string, unknown>;
      const friendly = FIELD_LABELS[schema.kind ?? ""] ?? {};
      const required = new Set(schema.required ?? []);
      return (
        <fieldset>
          <legend>{label}</legend>
          {Object.entries(schema.properties ?? {}).map(([key, child]) => (
            <SchemaField
              key={key}
              name={friendly[key] ?? key}
              schema={child}
              value={obj[key]}
              onChange={(v) => {
                const next = { ...obj };
                // Empty optional strings are removed so the site can skip rendering them.
                if (!required.has(key) && (v === "" || v === undefined)) delete next[key];
                else next[key] = v;
                onChange(next);
              }}
            />
          ))}
        </fieldset>
      );
    }
    case "array": {
      const arr = Array.isArray(value) ? (value as unknown[]) : [];
      const item = schema.items ?? {};
      const full = schema.maxItems !== undefined && arr.length >= schema.maxItems;
      const swap = (i: number, j: number) => {
        const next = [...arr];
        [next[i], next[j]] = [next[j] as unknown, next[i] as unknown];
        onChange(next);
      };
      return (
        <fieldset>
          <legend>{label} ({arr.length}{schema.maxItems ? `/${schema.maxItems}` : ""})</legend>
          {arr.map((v, i) => (
            <div key={i}>
              <SchemaField name={`${name} ${i + 1}`} schema={item} value={v} onChange={(nv) => onChange(arr.map((x, k) => (k === i ? nv : x)))} />
              <div className="row">
                <button type="button" className="secondary" disabled={i === 0} onClick={() => swap(i, i - 1)}>↑</button>
                <button type="button" className="secondary" disabled={i === arr.length - 1} onClick={() => swap(i, i + 1)}>↓</button>
                <button type="button" className="secondary" onClick={() => onChange(arr.filter((_, k) => k !== i))}>Remove</button>
              </div>
            </div>
          ))}
          <button type="button" className="secondary" disabled={full} onClick={() => onChange([...arr, blank(item)])}>+ Add</button>
        </fieldset>
      );
    }
    case "boolean":
      return (
        <label className="f">
          <span><input type="checkbox" style={{ width: "auto" }} checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} /> {label}</span>
        </label>
      );
    case "number": case "integer":
      return (
        <label className="f">{label}
          <input type="number" value={typeof value === "number" ? value : 0} onChange={(e) => onChange(Number(e.target.value))} />
        </label>
      );
    default: {
      const text = typeof value === "string" ? value : "";
      const Tag = schema.kind === "textarea" ? "textarea" : "input";
      return (
        <label className="f">{label}
          <Tag value={text} maxLength={schema.maxLength} onChange={(e) => onChange(e.target.value)} />
          {schema.maxLength ? <span className="count">{text.length}/{schema.maxLength}</span> : null}
        </label>
      );
    }
  }
}
