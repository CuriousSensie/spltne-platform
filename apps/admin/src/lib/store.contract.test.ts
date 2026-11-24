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
      expect(await resolvePreviewCode(deps, { code: c.code, ip: "6.6.6.6" })).toEqual({ found: true, host: "bravo.spletne.com" });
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
