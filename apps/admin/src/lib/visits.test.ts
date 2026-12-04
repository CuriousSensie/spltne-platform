import { describe, expect, it } from "vitest";
import { isStaffToken, makeStaffToken } from "./crypto";
import { createMemoryStore } from "./memory-store";
import { createSite, redeemTicket, resolvePreviewCode, verifySitePassword, markDeleted, type Deps } from "./services";
import { VISIT_GAP_MS, describeUserAgent, recordEngagement, recordVisit } from "./visits";

async function setup() {
  let clock = new Date("2026-01-10T10:00:00Z");
  const deps: Deps = { store: createMemoryStore(), rootDomain: "spletne.com", codePepper: "p".repeat(32), now: () => clock };
  const site = await createSite(deps, { slug: "acme", businessName: "Acme", contactEmail: "a@a.si" });
  const other = await createSite(deps, { slug: "other", businessName: "Other", contactEmail: "o@o.si" });
  const visit = (over: Partial<Parameters<typeof recordVisit>[1]> = {}) =>
    recordVisit(deps, { token: site.apiToken, slug: "acme", sid: "session-1", ip: "1.1.1.1", userAgent: "Mozilla/5.0 (iPhone) Safari", country: "si", city: "Ljubljana", staff: false, ...over });
  return { deps, site, other, visit, advance: (ms: number) => { clock = new Date(clock.getTime() + ms); } };
}

describe("recordVisit", () => {
  it("starts a visit, counts reloads inside it, and starts a new one after 30 quiet minutes", async () => {
    const { deps, visit, advance } = await setup();
    expect(await visit()).toBe(true);
    advance(60_000);
    await visit();
    let list = await deps.store.listVisits("acme", 10);
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ pageviews: 2, country: "SI", city: "Ljubljana", device: "mobile", browser: "Safari", internal: false, seen: false });
    expect(list[0]?.ipHash).toMatch(/^[0-9a-f]{16}$/);
    expect(JSON.stringify(list[0])).not.toContain("1.1.1.1");
    advance(VISIT_GAP_MS + 1);
    await visit();
    list = await deps.store.listVisits("acme", 10);
    expect(list).toHaveLength(2);
    expect(list[0]?.pageviews).toBe(1);
  });

  it("gives another login its own visit and tells the devices apart", async () => {
    const { deps, visit } = await setup();
    await visit();
    await visit({ sid: "session-2", ip: "2.2.2.2", userAgent: "Mozilla/5.0 (Windows NT 10.0) Chrome/120" });
    const list = await deps.store.listVisits("acme", 10);
    expect(list).toHaveLength(2);
    expect(new Set(list.map((v) => v.ipHash)).size).toBe(2);
    expect(list.map((v) => v.device).sort()).toEqual(["desktop", "mobile"]);
  });

  it("keeps staff visits out of the counts", async () => {
    const { deps, visit } = await setup();
    await visit({ staff: true });
    expect((await deps.store.listVisits("acme", 10))[0]).toMatchObject({ internal: true, seen: true });
    expect(await deps.store.visitSummaries()).toEqual([]);
    await visit({ sid: "session-9" });
    expect(await deps.store.visitSummaries()).toMatchObject([{ slug: "acme", visits: 1, unseen: 1 }]);
    await deps.store.markVisitsSeen("acme");
    expect(await deps.store.visitSummaries()).toMatchObject([{ slug: "acme", visits: 1, unseen: 0 }]);
  });

  it("refuses a token that belongs to another site, and a deleted one", async () => {
    const { deps, site, other, visit } = await setup();
    expect(await visit({ token: other.apiToken })).toBe(false);
    expect(await visit({ token: "nope" })).toBe(false);
    expect(await deps.store.listVisits("acme", 10)).toHaveLength(0);
    await visit();
    await markDeleted(deps, "acme");
    expect(await deps.store.listVisits("acme", 10)).toHaveLength(0);
    expect(await recordVisit(deps, { token: site.apiToken, slug: "acme", sid: "s", ip: "", userAgent: "", staff: false })).toBe(false);
  });
});

describe("recordEngagement", () => {
  it("adds time, scroll and taps to the session's newest visit, clamped", async () => {
    const { deps, site, visit } = await setup();
    const eng = (over = {}) => recordEngagement(deps, { token: site.apiToken, slug: "acme", sid: "session-1", activeSec: 30, maxScroll: 40, taps: { phone: 1, email: 0, cta: 0 }, ...over });
    expect(await eng()).toBe(false); // nothing to attach to yet
    await visit();
    expect(await eng()).toBe(true);
    await eng({ activeSec: 20, maxScroll: 25, taps: { phone: 0, email: 2, cta: 1 } });
    await eng({ activeSec: 999999, maxScroll: 500 });
    const v = (await deps.store.listVisits("acme", 1))[0];
    expect(v).toMatchObject({ activeSec: 30 + 20 + 14_400, maxScroll: 100, taps: { phone: 2, email: 2, cta: 1 } });
  });
});

describe("login log", () => {
  it("records wrong passwords, good passwords and spletne.com codes, without raw IPs", async () => {
    const { deps, site } = await setup();
    const login = (password: string) => verifySitePassword(deps, { token: site.apiToken, host: site.site.host, password, ip: "9.9.9.9" });
    await login("wrong1");
    await login(site.password);
    const r = await resolvePreviewCode(deps, { code: site.password, ip: "8.8.8.8" });
    if (!r.found || !r.ticket) throw new Error("expected a ticket");
    await redeemTicket(deps, { token: site.apiToken, host: site.site.host, ticket: r.ticket, ip: "8.8.8.8" });
    const events = await deps.store.listLoginEvents("acme", 10);
    expect(events.map((e) => `${e.method}:${e.ok}`).sort()).toEqual(["code:true", "password:false", "password:true"]);
    expect(JSON.stringify(events)).not.toMatch(/9\.9\.9\.9|8\.8\.8\.8/);
  });
});

describe("staff token and user agent", () => {
  it("verifies, expires and rejects tampering", () => {
    const secret = "s".repeat(40);
    const { value } = makeStaffToken(secret, 1000);
    expect(isStaffToken(value, secret, 1500)).toBe(true);
    expect(isStaffToken(value, secret, 1000 + 31 * 24 * 3600)).toBe(false);
    expect(isStaffToken(value, "t".repeat(40), 1500)).toBe(false);
    expect(isStaffToken(`${Number(value.split(".")[0]) + 99999}.${value.split(".")[1]}`, secret, 1500)).toBe(false);
    expect(isStaffToken(undefined, secret)).toBe(false);
  });
  it("classifies common browsers", () => {
    expect(describeUserAgent("Mozilla/5.0 (iPad; CPU OS 17) Safari")).toEqual({ device: "tablet", browser: "Safari" });
    expect(describeUserAgent("Mozilla/5.0 (Linux; Android 14) Chrome/120 Mobile")).toEqual({ device: "mobile", browser: "Chrome" });
    expect(describeUserAgent("Mozilla/5.0 (Windows NT 10.0) Chrome/120 Edg/120")).toEqual({ device: "desktop", browser: "Edge" });
  });
});
