import { describe, expect, it } from "vitest";
import { conformToSchema, type JsonSchema } from "./content-model";
import { validateAgainstSchema } from "./content-validate";

// The strict (additionalProperties: false) shape z.toJSONSchema emits; JsonSchema omits that field, hence the cast.
const schema = {
  type: "object",
  properties: {
    nav: { type: "object", properties: { daily: { type: "string" }, about: { type: "string" } }, required: ["daily", "about"], additionalProperties: false },
  },
  required: ["nav"],
  additionalProperties: false,
} as JsonSchema;
const defaults = { nav: { daily: "Dnevno", about: "O nas" } };

describe("stale edit from a tab opened before a schema change", () => {
  const stale = { nav: { about: "Edited" }, terms: { title: "old" } };

  it("is refused by the strict validator as is", () => {
    expect(validateAgainstSchema(schema as Record<string, unknown>, stale).ok).toBe(false);
  });

  it("is saved once conformed: removed keys dropped, new keys filled, edits kept", () => {
    const res = validateAgainstSchema(schema as Record<string, unknown>, conformToSchema(schema, stale, defaults));
    expect(res).toEqual({ ok: true, values: { nav: { daily: "Dnevno", about: "Edited" } } });
  });
});
