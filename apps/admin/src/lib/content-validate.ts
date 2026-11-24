import { z } from "zod";

/**
 * Validate an edit against the JSON Schema a site synced. Returns a readable
 * error, or the cleaned values (unknown keys stripped).
 */
export function validateAgainstSchema(
  schemaJson: Record<string, unknown>,
  values: unknown,
): { ok: true; values: unknown } | { ok: false; error: string } {
  let schema: z.ZodType;
  try {
    schema = z.fromJSONSchema(schemaJson as Parameters<typeof z.fromJSONSchema>[0]);
  } catch (error) {
    return { ok: false, error: `Stored schema is unusable: ${error instanceof Error ? error.message : "unknown"}` };
  }
  const parsed = schema.safeParse(values);
  return parsed.success ? { ok: true, values: parsed.data } : { ok: false, error: z.prettifyError(parsed.error) };
}
