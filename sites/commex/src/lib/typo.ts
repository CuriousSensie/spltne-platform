/** Keys whose values go into mailto: links or URLs and must stay plain. */
const PLAIN_KEYS = new Set(["mailSubject", "mailSubjectEquipment", "mapUrl", "email", "phoneTel", "mobileTel"]);

/**
 * Slovenian typography: no line break after the one-letter words k, s, v, z (and o, i, u, a),
 * and a non-breaking space between a number and its unit (12 m, 400 m²).
 */
export function nb(value: string): string {
  return value
    .replace(/(^|[\s(„])([ksvzoiuaKSVZOIUA])\s(?=\S)/gu, "$1$2\u00a0")
    .replace(/(\d)\s(?=(?:m²|m³|m|metrov|cm|mm|kg|l|%|°C|bar|let|M€)(?![\p{L}\d]))/gu, "$1\u00a0");
}

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

function walk(value: Json, key?: string): Json {
  if (typeof value === "string") return key && PLAIN_KEYS.has(key) ? value : nb(value);
  if (Array.isArray(value)) return value.map((v) => walk(v, key));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v, k)]));
  }
  return value;
}

/** Applies `nb` to every string in the content tree, once per request, before it reaches the components. */
export function typographic<T>(content: T): T {
  // content is plain JSON (strings, lists, objects), so the cast back to T is exact
  return walk(content as Json) as T;
}
