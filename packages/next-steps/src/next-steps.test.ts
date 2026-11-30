import { describe, expect, it, vi } from "vitest";
import { changesFormUrl, daysLeft, fetchPreviewStatus, postRequest, SubmitSchema, type NextStepsOptions } from "./client";
import { copy, daysBadge, daysPhrase } from "./copy";
import { checkFiles, contentMatchesType, MAX_TOTAL_BYTES, safeFileName } from "./files";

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
    expect(daysPhrase(1)).toBe("še 1 dan");
    expect(copy.delete.body(6)).toContain("velja še 6 dni");
    expect(copy.delete.body(null)).toContain("časovno omejeno");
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

  it("sends order step 2 only with the terms box ticked, as JSON to the same endpoint", async () => {
    quiet();
    const f = vi.fn(async () => Response.json({ ok: true, duplicate: false }, { status: 201 }));
    const step2 = { kind: "confirm", companyName: " Acme d.o.o. ", email: "ana@acme.si", referenceAllowed: false, termsAccepted: true } as const;
    for (const bad of [{ ...step2, termsAccepted: false }, { ...step2, companyName: "" }, { ...step2, email: "nope" }]) {
      expect(await postRequest(opts(f as unknown as typeof fetch), bad)).toEqual({ ok: false, reason: "invalid" });
    }
    expect(f).not.toHaveBeenCalled();
    expect(await postRequest(opts(f as unknown as typeof fetch), step2)).toEqual({ ok: true, duplicate: false });
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://app.spletne.com/api/sites/acme/requests");
    // Outside a Next request there are no headers: IP and browser go as empty strings.
    expect(JSON.parse(init.body as string)).toEqual({ ...step2, companyName: "Acme d.o.o.", ip: "", userAgent: "" });
  });
});

describe("changesFormUrl", () => {
  it("links to the form on our site with this preview filled in", () => {
    expect(changesFormUrl("https://spletne.com", "acme.spletne.com")).toBe("https://spletne.com/?site=acme.spletne.com&ref=preview#start");
    expect(changesFormUrl("https://spletne.com", null)).toBe("https://spletne.com/?ref=preview#start");
  });
});

const order = (extra: Record<string, string> = {}, files: File[] = []) => {
  const f = new FormData();
  for (const [k, v] of Object.entries({ name: "Ana", email: "ana@acme.si", phone: "", message: "Več modre", ...extra })) f.set(k, v);
  for (const file of files) f.append("files", file);
  return f;
};

describe("order form", () => {
  it("forwards a valid form as multipart with only the known fields", async () => {
    const f = vi.fn(async () => Response.json({ ok: true, duplicate: false }, { status: 201 }));
    const logo = new File([new Uint8Array([0x89, 0x50, 0x4e, 0x47])], "lo<go>.png", { type: "image/png" });
    const out = await postRequest(opts(f as unknown as typeof fetch), order({ token: "evil" }, [logo]));
    expect(out).toEqual({ ok: true, duplicate: false });
    const [, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    const sent = init.body as FormData;
    expect(sent.get("kind")).toBe("reserve");
    expect(sent.get("token")).toBeNull();
    expect((sent.get("files") as File).name).toBe("lo_go_.png");
    expect((init.headers as Record<string, string>)["Content-Type"]).toBeUndefined();
  });

  it("refuses a missing name, a bad email or a broken file rule without calling out", async () => {
    const f = vi.fn();
    const exe = new File(["MZ"], "virus.exe", { type: "application/x-msdownload" });
    for (const bad of [order({ name: " " }), order({ email: "nope" }), order({}, [exe])]) {
      expect(await postRequest(opts(f as unknown as typeof fetch), bad)).toEqual({ ok: false, reason: "invalid" });
    }
    expect(f).not.toHaveBeenCalled();
  });

  it("checks count, type and total size, and sniffs content", () => {
    const img = (size: number) => ({ name: "a.jpg", type: "image/jpeg", size });
    expect(checkFiles([img(10)])).toBeNull();
    expect(checkFiles(Array.from({ length: 6 }, () => img(10)))).toBe("count");
    expect(checkFiles([{ name: "a.exe", type: "", size: 1 }])).toBe("type");
    expect(checkFiles([{ name: "a.png", type: "image/jpeg", size: 1 }])).toBe("type");
    expect(checkFiles([img(MAX_TOTAL_BYTES), img(1)])).toBe("total");
    expect(contentMatchesType(new Uint8Array([0x25, 0x50, 0x44, 0x46]), "application/pdf", "a.pdf")).toBe(true);
    expect(contentMatchesType(new Uint8Array([0x4d, 0x5a]), "image/png", "a.png")).toBe(false);
    expect(contentMatchesType(new TextEncoder().encode("<?xml?><svg xmlns>"), "image/svg+xml", "a.svg")).toBe(true);
    expect(safeFileName("../../etc")).toBe("_.._etc");
  });

  it("keeps the partner's prices consistent", () => {
    expect(copy.reserve.steps[0]?.title).toContain("59 €");
    expect(copy.reserve.steps[1]?.title).toContain("200 €");
    expect(copy.delete.sent).toContain("24 ur");
  });
});
