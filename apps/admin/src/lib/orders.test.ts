import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMemoryStore } from "./memory-store";
import { confirmOrder, finalPaymentFor, formatGap } from "./orders";
import { createRequest, createSite, getPreviewStatus, markDeleted, REQUEST_LIMIT, type Deps } from "./services";

let clock: Date;
let deps: Deps;
beforeEach(() => {
  clock = new Date("2026-11-30T10:00:00Z");
  deps = { store: createMemoryStore(), rootDomain: "spletne.com", codePepper: "p".repeat(32), now: () => clock };
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});
const acme = () => createSite(deps, { slug: "acme", businessName: "Acme d.o.o.", contactEmail: "Owner@Acme.si" });
const input = (token: string, referenceAllowed = true, slug = "acme") =>
  ({ token, slug, companyName: "Acme d.o.o.", email: "Ana@Acme.si", referenceAllowed, ip: "1.1.1.1", userAgent: "test" });

describe("confirmOrder (order step 2, from the preview)", () => {
  it("records the acceptance with the second payment, +25 EUR without the reference permission", async () => {
    const { apiToken: token } = await acme();
    expect(finalPaymentFor(true)).toBe(200);
    expect(finalPaymentFor(false)).toBe(225);
    const out = await confirmOrder(deps, input(token, false));
    expect(out).toMatchObject({ ok: true, emailed: false, order: { slug: "acme", email: "ana@acme.si", referenceAllowed: false, finalPaymentEur: 225 } });
    expect(await deps.store.listOrders("acme")).toHaveLength(1);
    expect(await getPreviewStatus(deps, { token, slug: "acme" })).toMatchObject({ orderConfirmed: true, businessName: "Acme d.o.o." });
  });

  it("only takes the site's own token, and nothing for a deleted site", async () => {
    const { apiToken: token } = await acme();
    expect(await confirmOrder(deps, input("wrong"))).toEqual({ ok: false, reason: "not_found" });
    expect(await confirmOrder(deps, input(token, true, "other"))).toEqual({ ok: false, reason: "not_found" });
    await markDeleted(deps, "acme");
    expect(await confirmOrder(deps, input(token))).toEqual({ ok: false, reason: "not_found" });
  });

  it("is rate limited like client requests", async () => {
    const { apiToken: token } = await acme();
    for (let i = 0; i < REQUEST_LIMIT.max; i++) expect((await confirmOrder(deps, input(token))).ok).toBe(true);
    expect(await confirmOrder(deps, input(token))).toEqual({ ok: false, reason: "limited" });
  });

  it("mails the inbox as [2/2] with what the client entered and how long after step 1", async () => {
    const { apiToken: token } = await acme();
    await createRequest(deps, { token, slug: "acme", kind: "reserve", name: "Ana", message: "Hi" });
    clock = new Date(clock.getTime() + 12 * 60_000);
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("MAIL_FROM", "x@y.si");
    vi.stubEnv("NOTIFY_EMAIL", "us@spletne.com");
    const f = vi.fn(async () => Response.json({ id: "1" }));
    const out = await confirmOrder(deps, input(token, false), f as unknown as typeof fetch);
    expect(out).toMatchObject({ ok: true, emailed: true });
    const body = JSON.parse((f.mock.calls[0] as unknown as [string, RequestInit])[1].body as string) as { subject: string; text: string; reply_to: string };
    expect(body.subject).toBe("[2/2] Order confirmed: Acme d.o.o.");
    expect(body.reply_to).toBe("ana@acme.si");
    expect(body.text).toContain("NOT allowed → second payment 225 EUR");
    expect(body.text).toContain("(12 min before this)");
  });
});

describe("formatGap", () => {
  it("reads as minutes, hours or days", () => {
    expect(formatGap(5 * 60_000)).toBe("5 min");
    expect(formatGap(185 * 60_000)).toBe("3 h 5 min");
    expect(formatGap((2 * 24 + 4) * 3_600_000)).toBe("2 d 4 h");
  });
});
