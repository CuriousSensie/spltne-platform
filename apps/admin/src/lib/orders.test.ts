import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMemoryStore } from "./memory-store";
import { confirmOrder, finalPaymentFor, orderLink, resolveOrderToken, signOrderToken, verifyOrderToken } from "./orders";
import { createSite, markDeleted, type Deps } from "./services";

const DAY = 24 * 60 * 60 * 1000;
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
const input = (token: string, referenceAllowed = true) =>
  ({ token, companyName: "Acme d.o.o.", email: "Ana@Acme.si", referenceAllowed, ip: "1.1.1.1", userAgent: "test" });

describe("order links", () => {
  it("verifies its own tokens and refuses forged, other-key and expired ones", () => {
    const { token } = signOrderToken(deps, "acme");
    expect(verifyOrderToken(deps, token)).toBe("acme");
    expect(verifyOrderToken(deps, token.replace("acme", "evil"))).toBeNull();
    expect(verifyOrderToken({ ...deps, codePepper: "q".repeat(32) }, token)).toBeNull();
    expect(verifyOrderToken(deps, "garbage")).toBeNull();
    clock = new Date(clock.getTime() + 15 * DAY);
    expect(verifyOrderToken(deps, token)).toBeNull();
  });

  it("points at spletne.com/narocilo", () => {
    expect(orderLink(deps, "acme").url).toMatch(/^https:\/\/spletne\.com\/narocilo\?t=acme\.\d+\./);
  });

  it("resolves to the client's details, and not for a deleted site", async () => {
    await acme();
    const { token } = signOrderToken(deps, "acme");
    expect(await resolveOrderToken(deps, token)).toEqual({ slug: "acme", host: "acme.spletne.com", businessName: "Acme d.o.o.", contactEmail: "owner@acme.si" });
    await markDeleted(deps, "acme");
    expect(await resolveOrderToken(deps, token)).toBeNull();
  });
});

describe("confirmOrder", () => {
  it("records the acceptance with the second payment, +25 EUR without the reference permission", async () => {
    await acme();
    const { token } = signOrderToken(deps, "acme");
    expect(finalPaymentFor(true)).toBe(200);
    expect(finalPaymentFor(false)).toBe(225);
    const out = await confirmOrder(deps, input(token, false));
    expect(out).toMatchObject({ ok: true, emailed: false, order: { slug: "acme", email: "ana@acme.si", referenceAllowed: false, finalPaymentEur: 225 } });
    expect(await deps.store.listOrders("acme")).toHaveLength(1);
  });

  it("refuses a bad link, and mails the inbox when configured", async () => {
    await acme();
    expect(await confirmOrder(deps, input("acme.1.x"))).toEqual({ ok: false, reason: "invalid_link" });
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("MAIL_FROM", "x@y.si");
    vi.stubEnv("NOTIFY_EMAIL", "us@spletne.com");
    const f = vi.fn(async () => Response.json({ id: "1" }));
    const out = await confirmOrder(deps, input(signOrderToken(deps, "acme").token), f as unknown as typeof fetch);
    expect(out).toMatchObject({ ok: true, emailed: true });
    const body = JSON.parse((f.mock.calls[0] as unknown as [string, RequestInit])[1].body as string) as { text: string; reply_to: string };
    expect(body.reply_to).toBe("ana@acme.si");
    expect(body.text).toContain("second payment 200 EUR");
  });
});
