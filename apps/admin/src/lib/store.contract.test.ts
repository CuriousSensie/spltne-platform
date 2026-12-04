import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createMemoryStore } from "./memory-store";
import { createMongoStore, type MongoHandle } from "./mongo-store";
import { createSite, extendSite, resolvePreviewCode, effectiveStatus, verifySitePassword, type Deps } from "./services";
import { DuplicateError, type Store } from "./types";

/** The same behaviour must hold for the in-memory store and the real Mongo implementation. */
function contract(name: string, make: () => Promise<{ store: Store; close?: () => Promise<void> }>, enabled = true) {
  describe.skipIf(!enabled)(`Store contract: ${name}`, () => {
    let store: Store;
    let close: (() => Promise<void>) | undefined;
    let deps: Deps;
    beforeAll(async () => {
      ({ store, close } = await make());
      deps = { store, rootDomain: "spletne.com", codePepper: "p".repeat(32) };
    }, 120_000);
    afterAll(async () => { await close?.(); });

    it("enforces unique slug/host/code and round-trips sites", async () => {
      const a = await createSite(deps, { slug: "alpha", businessName: "Alpha", contactEmail: "a@a.si" });
      expect(await store.getSiteBySlug("alpha")).toMatchObject({ id: a.site.id, host: "alpha.spletne.com", status: "live" });
      await expect(createSite(deps, { slug: "alpha", businessName: "Again", contactEmail: "a@a.si" })).rejects.toBeInstanceOf(DuplicateError);
      expect((await store.getSiteByCodeHash(a.site.codeHash))?.slug).toBe("alpha");
      expect((await store.getSiteByTokenHash(a.site.apiTokenHash))?.slug).toBe("alpha");
      expect(await store.getSiteBySlug("missing")).toBeNull();
      expect(await store.updateSite("missing", { status: "expired" })).toBe(false);
    });

    it("runs login lockout and code lookup through the store", async () => {
      const c = await createSite(deps, { slug: "bravo", businessName: "Bravo", contactEmail: "b@b.si" });
      const login = (password: string) => verifySitePassword(deps, { token: c.apiToken, host: c.site.host, password, ip: "5.5.5.5" });
      for (let i = 0; i < 5; i++) expect(await login("nope")).toMatchObject({ reason: "invalid" });
      expect(await login(c.password)).toMatchObject({ ok: false, reason: "locked" });
      expect(await resolvePreviewCode(deps, { code: c.password, ip: "6.6.6.6" })).toMatchObject({ found: true, host: "bravo.spletne.com" });
    });

    it("expires by date and extends", async () => {
      await createSite(deps, { slug: "charlie", businessName: "C", contactEmail: "c@c.si" });
      const later = new Date(Date.now() + 15 * 24 * 3600 * 1000);
      expect(effectiveStatus((await store.getSiteBySlug("charlie"))!, later)).toBe("expired");
      await extendSite({ ...deps, now: () => later }, "charlie");
      expect(effectiveStatus((await store.getSiteBySlug("charlie"))!, later)).toBe("live");
    });

    it("upserts content without clobbering unrelated fields", async () => {
      await store.upsertContent("alpha", { schemaJson: { type: "object" }, defaults: { a: 1 }, draft: { a: 1 } });
      await store.upsertContent("alpha", { draft: { a: 2 }, updatedBy: "p@x" });
      await store.upsertContent("alpha", { published: { a: 2 }, publishedAt: new Date() });
      expect(await store.getContent("alpha")).toMatchObject({ slug: "alpha", schemaJson: { type: "object" }, defaults: { a: 1 }, draft: { a: 2 }, published: { a: 2 }, updatedBy: "p@x" });
      await store.deleteContent("alpha");
      expect(await store.getContent("alpha")).toBeNull();
    });

    it("stores, filters, updates, counts and removes client requests", async () => {
      const base = { status: "open" as const, message: "m", name: "", phone: "", contactEmail: "a@a.si", notified: false };
      const t0 = new Date("2026-11-24T10:00:00Z");
      await store.insertRequest({ ...base, id: "r1", slug: "alpha", kind: "delete", createdAt: t0 });
      await store.insertRequest({ ...base, id: "r2", slug: "alpha", kind: "reserve", createdAt: new Date(t0.getTime() + 1000) });
      await store.insertRequest({ ...base, id: "r3", slug: "bravo", kind: "delete", createdAt: new Date(t0.getTime() + 2000) });
      expect((await store.listRequests({ slug: "alpha" })).map((r) => r.id)).toEqual(["r2", "r1"]);
      expect((await store.listRequests({ status: "open" })).map((r) => r.id)).toEqual(["r3", "r2", "r1"]);
      expect(await store.getRequest("r1")).toMatchObject({ slug: "alpha", kind: "delete", createdAt: t0 });
      expect(await store.getRequest("nope")).toBeNull();
      expect(await store.updateRequest("r1", { status: "handled", handledBy: "p", handledAt: t0 })).toBe(true);
      expect(await store.updateRequest("nope", { status: "handled" })).toBe(false);
      expect((await store.listRequests({ slug: "alpha", status: "open" })).map((r) => r.id)).toEqual(["r2"]);
      expect(await store.countRequestsSince("alpha", new Date(t0.getTime() + 500))).toBe(1);
      expect(await store.countRequestsSince("alpha", t0)).toBe(2);
      await store.deleteRequestsFor("alpha");
      expect(await store.listRequests({ slug: "alpha" })).toEqual([]);
      expect(await store.listRequests({ slug: "bravo" })).toHaveLength(1);
    });

    it("stores order confirmations per site, newest first, and drops them with the site", async () => {
      const t0 = new Date("2026-11-30T10:00:00Z");
      const base = { companyName: "A", email: "a@a.si", referenceAllowed: true, finalPaymentEur: 200, termsVersion: "v", ip: "1.1.1.1", userAgent: "ua" };
      await store.insertOrder({ ...base, id: "o1", slug: "alpha", acceptedAt: t0 });
      await store.insertOrder({ ...base, id: "o2", slug: "alpha", acceptedAt: new Date(t0.getTime() + 1000) });
      await store.insertOrder({ ...base, id: "o3", slug: "bravo", acceptedAt: t0 });
      expect((await store.listOrders("alpha")).map((o) => o.id)).toEqual(["o2", "o1"]);
      expect(await store.listOrders("alpha")).toEqual(expect.arrayContaining([expect.objectContaining({ id: "o1", acceptedAt: t0, referenceAllowed: true })]));
      await store.deleteOrdersFor("alpha");
      expect(await store.listOrders("alpha")).toEqual([]);
      expect(await store.listOrders("bravo")).toHaveLength(1);
    });

    it("keeps the code (password hash) unique on update, and uses a login ticket exactly once", async () => {
      const a = await store.getSiteBySlug("alpha");
      const b = await store.getSiteBySlug("bravo");
      if (!a || !b) throw new Error("fixtures missing");
      await expect(store.updateSite("bravo", { codeHash: a.codeHash })).rejects.toBeInstanceOf(DuplicateError);
      expect(await store.updateSite("bravo", { codeHash: b.codeHash })).toBe(true); // its own value is fine

      const now = new Date("2026-11-24T10:00:00Z");
      const later = new Date(now.getTime() + 61_000);
      await store.insertTicket({ hash: "t-ok", slug: "alpha", expiresAt: new Date(now.getTime() + 60_000) });
      expect(await store.consumeTicket("t-ok", "bravo", now)).toBe(false); // another site cannot use it
      expect(await store.consumeTicket("t-ok", "alpha", now)).toBe(true);
      expect(await store.consumeTicket("t-ok", "alpha", now)).toBe(false); // single use
      await store.insertTicket({ hash: "t-old", slug: "alpha", expiresAt: new Date(now.getTime() + 60_000) });
      expect(await store.consumeTicket("t-old", "alpha", later)).toBe(false); // expired
      expect(await store.consumeTicket("missing", "alpha", now)).toBe(false);
    });

    it("stores visits and login events, updates them atomically and drops them with the site", async () => {
      const at = new Date("2026-02-01T10:00:00Z");
      const v = { id: "v1", slug: "alpha", sid: "s1", startedAt: at, lastSeenAt: at, pageviews: 1, activeSec: 0, maxScroll: 0, taps: { phone: 0, email: 0, cta: 0 }, country: "SI", city: "Maribor", device: "mobile" as const, browser: "Safari", ipHash: "abc", internal: false, seen: false };
      await store.insertVisit(v);
      await store.insertVisit({ ...v, id: "v2", sid: "s2", internal: true, seen: true });
      expect((await store.getLatestVisit("alpha", "s1"))?.id).toBe("v1");
      expect(await store.getLatestVisit("alpha", "nope")).toBeNull();
      const later = new Date("2026-02-01T10:05:00Z");
      expect(await store.updateVisit("v1", { set: { lastSeenAt: later }, inc: { pageviews: 1, activeSec: 12, phone: 1 }, max: { maxScroll: 60 } })).toBe(true);
      await store.updateVisit("v1", { max: { maxScroll: 30 } });
      expect(await store.updateVisit("missing", { inc: { pageviews: 1 } })).toBe(false);
      expect(await store.getLatestVisit("alpha", "s1")).toMatchObject({ pageviews: 2, activeSec: 12, maxScroll: 60, taps: { phone: 1, email: 0, cta: 0 }, lastSeenAt: later });
      expect((await store.listVisits("alpha", 10)).map((x) => x.id)).toHaveLength(2);
      expect((await store.visitSummaries()).find((x) => x.slug === "alpha")).toMatchObject({ visits: 1, unseen: 1, lastAt: later });
      await store.markVisitsSeen("alpha");
      expect((await store.visitSummaries()).find((x) => x.slug === "alpha")?.unseen).toBe(0);
      await store.insertLoginEvent({ id: "l1", slug: "alpha", at, method: "password", ok: false, ipHash: "abc" });
      expect(await store.listLoginEvents("alpha", 5)).toHaveLength(1);
      await store.deleteVisitsFor("alpha");
      expect(await store.listVisits("alpha", 10)).toHaveLength(0);
      expect(await store.listLoginEvents("alpha", 5)).toHaveLength(0);
    });

    it("stores admins uniquely by email", async () => {
      await store.insertAdmin({ id: crypto.randomUUID(), email: "p@spletne.com", passwordHash: "h", createdAt: new Date() });
      expect((await store.getAdminByEmail("p@spletne.com"))?.email).toBe("p@spletne.com");
      await expect(store.insertAdmin({ id: crypto.randomUUID(), email: "p@spletne.com", passwordHash: "h", createdAt: new Date() })).rejects.toBeInstanceOf(DuplicateError);
    });
  });
}

contract("memory", async () => ({ store: createMemoryStore() }));

// Real Mongo: set MONGO_TEST_URI (e.g. the Atlas URI). Uses a throwaway database that is dropped afterwards.
contract(
  "mongo (MONGO_TEST_URI)",
  async () => {
    const dbName = `spl_contract_${crypto.randomUUID().slice(0, 8)}`;
    const handle: MongoHandle = await createMongoStore(process.env.MONGO_TEST_URI as string, dbName);
    return { store: handle.store, close: async () => { await handle.db.dropDatabase(); await handle.close(); } };
  },
  Boolean(process.env.MONGO_TEST_URI),
);
