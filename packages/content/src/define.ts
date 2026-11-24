import { z } from "zod";

export type ContentSchema = z.ZodObject<z.ZodRawShape>;

export interface ContentDefinition<S extends ContentSchema> {
  schema: S;
  defaults: z.infer<S>;
  /** JSON Schema the admin uses to render the edit form. */
  jsonSchema: Record<string, unknown>;
}

/**
 * Declare a site's editable content. Defaults are validated at definition
 * time so a bad scaffold fails the build instead of the preview.
 */
export function defineContent<S extends ContentSchema>(
  schema: S,
  defaults: z.input<S>,
): ContentDefinition<S> {
  const parsed = schema.safeParse(defaults);
  if (!parsed.success) {
    throw new Error(`Invalid content defaults: ${z.prettifyError(parsed.error)}`);
  }
  return {
    schema,
    defaults: parsed.data,
    jsonSchema: z.toJSONSchema(schema) as Record<string, unknown>,
  };
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Objects merge key by key; arrays and scalars from `stored` replace defaults. */
function deepMerge(base: unknown, over: unknown): unknown {
  if (over === undefined) return base;
  if (isPlainObject(base) && isPlainObject(over)) {
    const out: Record<string, unknown> = { ...base };
    for (const key of Object.keys(over)) out[key] = deepMerge(base[key], over[key]);
    return out;
  }
  return over;
}

/**
 * Merge the partner's saved values over the defaults and validate.
 * If the saved values are invalid the site keeps rendering with defaults,
 * and the problem is logged (not swallowed) so it shows up in Vercel logs.
 */
export function resolveContent<S extends ContentSchema>(
  def: ContentDefinition<S>,
  stored: unknown,
  onInvalid: (message: string) => void = (m) => console.error("[content]", m),
): z.infer<S> {
  if (stored === undefined || stored === null) return def.defaults;
  const parsed = def.schema.safeParse(deepMerge(def.defaults, stored));
  if (!parsed.success) {
    onInvalid(`Stored content invalid, using defaults: ${z.prettifyError(parsed.error)}`);
    return def.defaults;
  }
  return parsed.data;
}

/** Validate an edit coming from the admin before it is stored. */
export function validateContent<S extends ContentSchema>(
  def: ContentDefinition<S>,
  values: unknown,
): { ok: true; values: z.infer<S> } | { ok: false; error: string } {
  const parsed = def.schema.safeParse(values);
  return parsed.success
    ? { ok: true, values: parsed.data }
    : { ok: false, error: z.prettifyError(parsed.error) };
}
