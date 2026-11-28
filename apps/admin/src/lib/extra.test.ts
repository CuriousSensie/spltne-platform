import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { validateAgainstSchema } from "./content-validate";
import { notifySite, revalidateToken } from "./revalidate";
import { createMemoryStore } from "./memory-store";
import { createSite, disableSite, resolvePreviewCode, rotatePassword, type Deps } from "./services";

const schema = z.toJSONSchema(
  z.object({ title: z.object({ before: z.string().max(10), em: z.string().optional() }), faq: z.array(z.object({ q: z.string() })).max(2) }),
) as Record<string, unknown>;

describe("validateAgainstSchema", () => {
  it("accepts valid values and rejects unknown keys", () => {
    expect(validateAgainstSchema(schema, { title: { before: "Hi" }, faq: [{ q: "x" }] })).toEqual({
      ok: true,
      values: { title: { before: "Hi" }, faq: [{ q: "x" }] },
    });
    expect(validateAgainstSchema(schema, { title: { before: "Hi" }, faq: [], extra: 1 }).ok).toBe(false);
  });
  it("rejects too long strings, too many items, and wrong types", () => {
    expect(validateAgainstSchema(schema, { title: { before: "x".repeat(11) }, faq: [] }).ok).toBe(false);
    expect(validateAgainstSchema(schema, { title: { before: "a" }, faq: [{ q: "1" }, { q: "2" }, { q: "3" }] }).ok).toBe(false);
    expect(validateAgainstSchema(schema, "nope").ok).toBe(false);
  });
});

describe("revalidate", () => {
  it("derives distinct stable per-site tokens", () => {
    const m = "m".repeat(32);
    expect(revalidateToken(m, "a")).toBe(revalidateToken(m, "a"));
    expect(revalidateToken(m, "a")).not.toBe(revalidateToken(m, "b"));
  });
  it("posts with the derived token and reports failures without throwing", async () => {
    const f = vi.fn(async () => new Response(null, { status: 200 }));
    expect(await notifySite("a.spletne.com", "a", { master: "m".repeat(32), fetchImpl: f as unknown as typeof fetch })).toEqual({ ok: true });
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://a.spletne.com/api/revalidate");
    expect((init.headers as Record<string, string>).Authorization).toBe(`Bearer ${revalidateToken("m".repeat(32), "a")}`);
    const down = vi.fn(async () => { throw new Error("ECONNREFUSED"); });
    expect(await notifySite("a.spletne.com", "a", { master: "m".repeat(32), fetchImpl: down as unknown as typeof fetch })).toEqual({ ok: false, error: "ECONNREFUSED" });
  });
});

describe("access management", () => {
  const deps: Deps = { store: createMemoryStore(), rootDomain: "spletne.com", codePepper: "p".repeat(32) };
  it("rotating the password kills the old code; disabling locks the site", async () => {
    const c = await createSite(deps, { slug: "acme", businessName: "A", contactEmail: "a@a.si" });
    const fresh = await rotatePassword(deps, "acme");
    expect(await resolvePreviewCode(deps, { code: c.password, ip: "7.7.7.7" })).toEqual({ found: false });
    expect(await resolvePreviewCode(deps, { code: fresh, ip: "7.7.7.7" })).toMatchObject({ found: true });
    await disableSite(deps, "acme");
    expect((await deps.store.getSiteBySlug("acme"))?.status).toBe("expired");
    await expect(rotatePassword(deps, "nope")).rejects.toThrow(/Unknown site/);
  });
});
