import { describe, expect, it, vi } from "vitest";
import { orderFormUrl, daysLeft, fetchPreviewStatus, postRequest, SubmitSchema, type NextStepsOptions } from "./client";
import { afterDays, copy, daysBadge, FINAL_PAYMENT_EUR, FIRST_PAYMENT_EUR, TOTAL_EUR } from "./copy";

const opts = (fetchImpl: typeof fetch): NextStepsOptions => ({ baseUrl: "https://app.spletne.com/", slug: "acme", token: "tok", fetchImpl });
const quiet = () => vi.spyOn(console, "error").mockImplementation(() => undefined);

describe("days", () => {
  it("rounds up and never goes below zero", () => {
    const now = new Date("2026-11-24T10:00:00Z");
    expect(daysLeft("2026-11-30T10:00:00Z", now)).toBe(6);
    expect(daysLeft("2026-11-30T09:00:00Z", now)).toBe(6);
    expect(daysLeft("2026-11-24T10:30:00Z", now)).toBe(1);
    expect(daysLeft("2026-11-20T10:00:00Z", now)).toBe(0);
    expect(daysLeft("garbage", now)).toBe(0);
  });

  it("uses Slovenian wording for 0, 1, 2 and more days", () => {
    expect(daysBadge(0)).toBe("danes poteče");
    expect(daysBadge(1)).toBe("še 1 dan");
    expect(daysBadge(2)).toBe("še 2 dni");
    expect(daysBadge(6)).toBe("še 6 dni");
    expect(afterDays(1)).toBe("po 1 dnevu");
    expect(afterDays(6)).toBe("po 6 dneh");
    expect(copy.exit.body(6)).toContain("bomo po 6 dneh trajno izbrisali");
    expect(copy.exit.body(null)).toContain("ob izteku");
  });

  it("keeps the amounts consistent in the texts", () => {
    expect(TOTAL_EUR).toBe(FIRST_PAYMENT_EUR + FINAL_PAYMENT_EUR);
    expect(copy.offer.steps[0]?.title).toContain("59 €");
    expect(copy.offer.steps[1]?.title).toContain("200 €");
    expect(copy.offer.total.value).toBe("259 €");
    expect(copy.button).toContain("59 €");
    expect(copy.exit.done.sl).toContain("24 urah");
    expect(copy.exit.done.en).toContain("24 hours");
  });
});

describe("fetchPreviewStatus", () => {
  it("calls the status endpoint with the site token and no caching", async () => {
    const f = vi.fn(async () => Response.json({ host: "acme.spletne.com", status: "live", expiresAt: "2026-12-01T00:00:00Z", openRequests: ["reserve"] }));
    const status = await fetchPreviewStatus(opts(f as unknown as typeof fetch));
    expect(status?.openRequests).toEqual(["reserve"]);
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://app.spletne.com/api/sites/acme/status");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer tok");
    expect(init.cache).toBe("no-store");
  });

  it("returns null (the block still renders) when the control plane fails", async () => {
    quiet();
    expect(await fetchPreviewStatus(opts((async () => new Response("no", { status: 500 })) as unknown as typeof fetch))).toBeNull();
    expect(await fetchPreviewStatus(opts((async () => { throw new Error("down"); }) as unknown as typeof fetch))).toBeNull();
  });
});

describe("postRequest", () => {
  it("rejects anything the browser could send that is not a valid request, without calling out", async () => {
    const f = vi.fn();
    for (const bad of [null, {}, { kind: "nuke" }, { kind: "delete", message: "x".repeat(1001) }, { kind: "reserve", name: 5 }]) {
      expect(await postRequest(opts(f as unknown as typeof fetch), bad)).toEqual({ ok: false, reason: "invalid" });
    }
    expect(f).not.toHaveBeenCalled();
  });

  it("posts only the known fields", async () => {
    const f = vi.fn(async () => Response.json({ ok: true, duplicate: false }, { status: 201 }));
    const out = await postRequest(opts(f as unknown as typeof fetch), { kind: "reserve", name: "Ana", slug: "other", token: "evil" });
    expect(out).toEqual({ ok: true, duplicate: false });
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://app.spletne.com/api/sites/acme/requests");
    expect(JSON.parse(init.body as string)).toEqual({ kind: "reserve", name: "Ana" });
  });

  it("maps a duplicate, the rate limit and failures to results instead of throwing", async () => {
    quiet();
    const dup = async () => Response.json({ ok: true, duplicate: true });
    expect(await postRequest(opts(dup as unknown as typeof fetch), { kind: "delete" })).toEqual({ ok: true, duplicate: true });
    const limited = async () => new Response("{}", { status: 429 });
    expect(await postRequest(opts(limited as unknown as typeof fetch), { kind: "delete" })).toEqual({ ok: false, reason: "limited" });
    const bad = async () => new Response("{}", { status: 404 });
    expect(await postRequest(opts(bad as unknown as typeof fetch), { kind: "delete" })).toEqual({ ok: false, reason: "failed" });
    const down = async () => { throw new Error("network"); };
    expect(await postRequest(opts(down as unknown as typeof fetch), { kind: "delete" })).toEqual({ ok: false, reason: "failed" });
  });

  it("validates with the same schema the actions use", () => {
    expect(SubmitSchema.safeParse({ kind: "delete" }).success).toBe(true);
  });
});

describe("orderFormUrl", () => {
  it("links to the order form on our site with this preview filled in", () => {
    expect(orderFormUrl("https://spletne.com", "acme.spletne.com")).toBe("https://spletne.com/?site=acme.spletne.com&ref=preview&intent=order#start");
    expect(orderFormUrl("https://spletne.com", null)).toBe("https://spletne.com/?ref=preview&intent=order#start");
  });
});
