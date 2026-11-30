import { beforeEach, describe, expect, it } from "vitest";
import { createMemoryStore } from "./memory-store";
import {
  CODE_GLOBAL_LOCKOUT, CODE_LOCKOUT, DELETE_WITHIN_HOURS, InvalidPasswordError, LOCKOUT, PREVIEW_DAYS, PasswordInUseError, TICKET_TTL_MS, redeemTicket, REQUEST_LIMIT, cleanText, createRequest,
  createSite, extendSite, parseExtendDays, EXTEND_DAYS_MAX, disableSite, getPreviewStatus, markDeleted, markRequestHandled, publish, syncCodesFromPasswords,
  readClientPassword, readPublished, resolvePreviewCode, rotatePassword, saveDraft, setSchema, effectiveStatus,
  verifySitePassword, type Deps,
} from "./services";
import { openSecret, sealSecret, generateAccessPassword, generatePassword, normalizePassword, validateAccessPassword, verifyPasswordHash, hashPassword, CODE_PATTERN, hashCode } from "./crypto";
import { slugify, validateSlug, withRandomSuffix } from "./slug";

const DAY = 24 * 60 * 60 * 1000;
let clock = new Date("2026-11-24T10:00:00Z");
let deps: Deps;
beforeEach(() => {
  clock = new Date("2026-11-24T10:00:00Z");
  deps = { store: createMemoryStore(), rootDomain: "spletne.com", codePepper: "p".repeat(32), now: () => clock };
});
const advance = (ms: number) => { clock = new Date(clock.getTime() + ms); };
const make = (slug = "acme") =>
  createSite(deps, { slug, businessName: "Acme d.o.o.", contactEmail: "Owner@Acme.si" });

describe("crypto + slug helpers", () => {
  it("hashes and verifies passwords, normalizing input", async () => {
    const h = await hashPassword("abcd-efgh");
    expect(await verifyPasswordHash("abcd-efgh", h)).toBe(true);
    expect(await verifyPasswordHash("nope", h)).toBe(false);
    expect(await verifyPasswordHash("x", "garbage")).toBe(false);
    expect(normalizePassword(" ABCD-efgh  ")).toBe("abcdefgh");
    expect(generatePassword()).toMatch(/^([a-z2-9]{4}-){3}[a-z2-9]{4}$/);
  });

  it("generates 6-character client passwords that are easy to say", () => {
    for (let i = 0; i < 300; i++) {
      const pw = generateAccessPassword();
      expect(pw).toMatch(/^[A-HJKMNP-Z2-9]{6}$/);
      expect(pw.replace(/\D/g, "").length).toBeGreaterThanOrEqual(2);
      expect(pw.replace(/\d/g, "").length).toBeGreaterThanOrEqual(2);
    }
  });

  it("validates a password the admin typed", () => {
    for (const ok of ["29gt12", "SEL366", " sel-366 ", "0o1il9"]) expect(validateAccessPassword(ok)).toBeNull();
    for (const bad of ["abc", "12345", "123456", "aaaaaa", "abcdef", "password", "ab cd!", "čšž123", "270a92xk", "a".repeat(13) + "1"]) {
      expect(validateAccessPassword(bad), bad).not.toBeNull();
    }
  });

  it("every password that can be set is a code the marketing form accepts", () => {
    for (let i = 0; i < 200; i++) expect(generateAccessPassword()).toMatch(CODE_PATTERN);
    for (const typed of ["29gt12", "SEL366", " sel-366 ", "0o1il9"]) expect(normalizePassword(typed).toUpperCase()).toMatch(CODE_PATTERN);
  });

  it("validates, slugifies and reserves slugs", () => {
    expect(validateSlug("kavarna-cebelica")).toBeNull();
    for (const bad of ["www", "app", "-x", "x-", "A", "a--b", "a_b", ""]) expect(validateSlug(bad)).not.toBeNull();
    expect(slugify("Kavarna Čebelica d.o.o.")).toBe("kavarna-cebelica-d-o-o");
    expect(withRandomSuffix("acme")).toMatch(/^acme-[a-z2-9]{4}$/);
  });
});

describe("createSite", () => {
  it("stores only hashes, host and a 6-day expiry", async () => {
    const { site, password, apiToken } = await make();
    expect(site.host).toBe("acme.spletne.com");
    expect(site.contactEmail).toBe("owner@acme.si");
    expect(site.expiresAt.getTime() - site.createdAt.getTime()).toBe(PREVIEW_DAYS * DAY);
    const stored = JSON.stringify(site);
    for (const secret of [password, apiToken]) expect(stored).not.toContain(secret);
    // the spletne.com code is the password, stored only as a keyed hash
    expect(site.codeHash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("rejects reserved and duplicate slugs", async () => {
    await expect(make("www")).rejects.toThrow(/reserved/);
    await make();
    await expect(make()).rejects.toThrow(/Duplicate/);
  });
});

describe("verifySitePassword", () => {
  const attempt = (c: Awaited<ReturnType<typeof make>>, password: string, over = {}) =>
    verifySitePassword(deps, { token: c.apiToken, host: c.site.host, password, ip: "1.1.1.1", ...over });

  it("accepts the right password (any casing/dashes) and caps session at expiry", async () => {
    const c = await make();
    const r = await attempt(c, c.password.toUpperCase().replaceAll("-", " "));
    expect(r).toEqual({ ok: true, siteId: c.site.id, notAfter: Math.floor(c.site.expiresAt.getTime() / 1000) });
  });

  it("rejects wrong password, wrong token and a token used on another host the same way", async () => {
    const c = await make();
    const other = await make("other");
    expect(await attempt(c, "wrong")).toEqual({ ok: false, reason: "invalid" });
    expect(await attempt(c, c.password, { token: "spl_bogus" })).toEqual({ ok: false, reason: "invalid" });
    expect(await attempt(c, c.password, { host: other.site.host })).toEqual({ ok: false, reason: "invalid" });
  });

  it("locks an ip after repeated failures, even for the right password, then recovers", async () => {
    const c = await make();
    for (let i = 0; i < LOCKOUT.maxFailures; i++) await attempt(c, "wrong");
    const locked = await attempt(c, c.password);
    expect(locked).toMatchObject({ ok: false, reason: "locked" });
    expect(await attempt(c, c.password, { ip: "9.9.9.9" })).toMatchObject({ ok: true }); // other ip unaffected
    advance(LOCKOUT.windowMs + 1000);
    expect(await attempt(c, c.password)).toMatchObject({ ok: true });
  });

  it("lets the admin choose the password, case-insensitively, and rejects weak ones", async () => {
    const c = await make();
    expect(await rotatePassword(deps, "acme", "sel366")).toBe("SEL366");
    expect(await attempt(c, "SEL366")).toMatchObject({ ok: true });
    expect(await attempt(c, "sel-366")).toMatchObject({ ok: true });
    await expect(rotatePassword(deps, "acme", "123456")).rejects.toBeInstanceOf(InvalidPasswordError);
    expect(await attempt(c, "SEL366")).toMatchObject({ ok: true });
  });

  it("reports expired after expiry, and after rotation the old password dies", async () => {
    const c = await make();
    const fresh = await rotatePassword(deps, "acme");
    expect(await attempt(c, c.password)).toMatchObject({ ok: false, reason: "invalid" });
    expect(await attempt(c, fresh)).toMatchObject({ ok: true });
    advance(PREVIEW_DAYS * DAY + 1);
    expect(await attempt(c, fresh)).toEqual({ ok: false, reason: "expired" });
  });

  it("does not shorten a preview the partner already extended", async () => {
    await make();
    const extended = await extendSite(deps, "acme", 30);
    await rotatePassword(deps, "acme");
    expect((await deps.store.getSiteBySlug("acme"))!.expiresAt.getTime()).toBe(extended.getTime());
  });
});

describe("resolvePreviewCode (the code is the client password)", () => {
  it("resolves the password to the host, ignoring case/spacing/dashes, and hands out a login ticket", async () => {
    const c = await make();
    const typed = ` ${c.password.slice(0, 3).toLowerCase()}-${c.password.slice(3).toLowerCase()} `;
    const r = await resolvePreviewCode(deps, { code: typed, ip: "2.2.2.2" });
    expect(r).toMatchObject({ found: true, host: "acme.spletne.com" });
    expect(r.found && r.ticket).toMatch(/^spl_/);
    expect((await deps.store.getSiteBySlug("acme"))?.codeHash).toBe(hashCode(c.password, deps.codePepper));
  });

  it("follows a rotated password: the old one stops resolving, the new one resolves", async () => {
    const c = await make();
    const fresh = await rotatePassword(deps, "acme");
    expect(await resolvePreviewCode(deps, { code: c.password, ip: "2.2.2.3" })).toEqual({ found: false });
    expect(await resolvePreviewCode(deps, { code: fresh, ip: "2.2.2.3" })).toMatchObject({ found: true });
    const typed = await rotatePassword(deps, "acme", "sel-366");
    expect(typed).toBe("SEL366");
    expect(await resolvePreviewCode(deps, { code: "sel366", ip: "2.2.2.3" })).toMatchObject({ found: true, host: "acme.spletne.com" });
  });

  it("refuses a typed password that another preview already uses, and writes nothing", async () => {
    const other = await make("other");
    const mine = await make("acme");
    await expect(rotatePassword(deps, "acme", other.password)).rejects.toBeInstanceOf(PasswordInUseError);
    expect(await verifyPasswordHash(normalizePassword(mine.password), (await deps.store.getSiteBySlug("acme"))!.passwordHash)).toBe(true);
    expect(await resolvePreviewCode(deps, { code: mine.password, ip: "2.2.2.4" })).toMatchObject({ found: true, host: "acme.spletne.com" });
    // keeping your own password is not a collision
    expect(await rotatePassword(deps, "acme", mine.password)).toBe(mine.password);
  });

  it("returns an identical miss for bad format and unknown code, then rate-limits per ip", async () => {
    await make();
    expect(await resolvePreviewCode(deps, { code: "!!", ip: "3.3.3.3" })).toEqual({ found: false });
    expect(await resolvePreviewCode(deps, { code: "AAAAAA", ip: "3.3.3.3" })).toEqual({ found: false });
    for (let i = 0; i < CODE_LOCKOUT.maxFailures; i++) await resolvePreviewCode(deps, { code: "AAAAAA", ip: "3.3.3.3" });
    expect(await resolvePreviewCode(deps, { code: "AAAAAA", ip: "3.3.3.3" })).toMatchObject({ found: false, limited: true });
  });

  it("also has a global miss budget: many ips guessing in turn lock everyone out until the window passes", async () => {
    const c = await make();
    for (let i = 0; i < CODE_GLOBAL_LOCKOUT.maxFailures; i++) await resolvePreviewCode(deps, { code: "AAAAAA", ip: `9.9.${Math.floor(i / 250)}.${i % 250}` });
    // even the correct code from a fresh ip is refused now
    expect(await resolvePreviewCode(deps, { code: c.password, ip: "8.8.8.8" })).toMatchObject({ found: false, limited: true });
    advance(CODE_GLOBAL_LOCKOUT.windowMs + 1000);
    expect(await resolvePreviewCode(deps, { code: c.password, ip: "8.8.8.8" })).toMatchObject({ found: true });
  });

  it("does not resolve drafts or deleted sites (a deleted site's password is free again)", async () => {
    const d = await createSite(deps, { slug: "drafty", businessName: "D", contactEmail: "d@d.si", status: "draft" });
    expect(await resolvePreviewCode(deps, { code: d.password, ip: "4.4.4.4" })).toEqual({ found: false });
    const e = await make();
    await markDeleted(deps, "acme");
    expect(await resolvePreviewCode(deps, { code: e.password, ip: "4.4.4.5" })).toEqual({ found: false });
    const x = await make("fresh");
    expect(await rotatePassword(deps, "fresh", e.password)).toBe(e.password);
    expect(x.site.slug).toBe("fresh");
  });
});

describe("login tickets (spletne.com -> preview)", () => {
  const redeem = (c: { apiToken: string; site: { host: string } }, ticket: string) =>
    redeemTicket(deps, { token: c.apiToken, host: c.site.host, ticket });
  const issue = async (c: { password: string }, ip = "1.1.1.1") => {
    const r = await resolvePreviewCode(deps, { code: c.password, ip });
    if (!r.found || !r.ticket) throw new Error("expected a ticket");
    return r.ticket;
  };

  it("logs the visitor in once, for the right site only", async () => {
    const c = await make();
    const other = await make("other");
    const ticket = await issue(c);
    expect(await redeem(other, ticket)).toEqual({ ok: false, reason: "invalid" }); // another site's token and host
    expect(await redeem(c, ticket)).toMatchObject({ ok: true, siteId: c.site.id, notAfter: Math.floor((clock.getTime() + PREVIEW_DAYS * DAY) / 1000) });
    expect(await redeem(c, ticket)).toEqual({ ok: false, reason: "invalid" }); // used up
    expect(await redeemTicket(deps, { token: "nope", host: c.site.host, ticket: await issue(c) })).toEqual({ ok: false, reason: "invalid" });
    expect(await redeemTicket(deps, { token: c.apiToken, host: "evil.spletne.com", ticket: await issue(c) })).toEqual({ ok: false, reason: "invalid" });
  });

  it("expires after a minute and never works for a made-up value", async () => {
    const c = await make();
    const ticket = await issue(c);
    advance(TICKET_TTL_MS + 1000);
    expect(await redeem(c, ticket)).toEqual({ ok: false, reason: "invalid" });
    expect(await redeem(c, "spl_" + "x".repeat(43))).toEqual({ ok: false, reason: "invalid" });
  });

  it("is only issued for a live preview; an expired or disabled one just gets its host (the gate says expired)", async () => {
    const c = await make();
    advance(PREVIEW_DAYS * DAY + 1000);
    const r = await resolvePreviewCode(deps, { code: c.password, ip: "5.5.5.5" });
    expect(r).toEqual({ found: true, host: "acme.spletne.com" });
    const d = await createSite(deps, { slug: "late", businessName: "L", contactEmail: "l@l.si" });
    const ticket = await issue(d);
    advance(PREVIEW_DAYS * DAY + 1000);
    expect(await redeem(d, ticket)).toEqual({ ok: false, reason: "expired" });
  });
});

describe("lifecycle", () => {
  it("shows expired from day 6 without any job, and extending revives", async () => {
    await make();
    const site = (await deps.store.getSiteBySlug("acme"))!;
    expect(effectiveStatus(site, clock)).toBe("live");
    advance(PREVIEW_DAYS * DAY + 1);
    expect(effectiveStatus(site, clock)).toBe("expired");
    await extendSite(deps, "acme");
    const revived = (await deps.store.getSiteBySlug("acme"))!;
    expect(effectiveStatus(revived, clock)).toBe("live");
    expect(revived.expiresAt.getTime()).toBe(clock.getTime() + PREVIEW_DAYS * DAY);
  });

  it("extends a running preview from its current expiry by the number of days given", async () => {
    await make();
    const before = (await deps.store.getSiteBySlug("acme"))!.expiresAt;
    const out = await extendSite(deps, "acme", 10);
    expect(out.getTime()).toBe(before.getTime() + 10 * DAY);
  });

  it("re-enabling a disabled or run-out preview starts fresh from now, not from what was left", async () => {
    await make();
    await disableSite(deps, "acme"); // expiry is still days away
    const out = await extendSite(deps, "acme");
    expect(out.getTime()).toBe(clock.getTime() + PREVIEW_DAYS * DAY);
    expect((await deps.store.getSiteBySlug("acme"))?.status).toBe("live");

    clock = new Date(clock.getTime() + (PREVIEW_DAYS + 20) * DAY); // ran out long ago
    const again = await extendSite(deps, "acme", 3);
    expect(again.getTime()).toBe(clock.getTime() + 3 * DAY);
  });

  it("validates the number of days an admin types", () => {
    expect(parseExtendDays("6")).toBe(6);
    expect(parseExtendDays(" 30 ")).toBe(30);
    for (const bad of ["", "0", "-2", "1.5", "abc", String(EXTEND_DAYS_MAX + 1), null, 7]) expect(() => parseExtendDays(bad)).toThrow();
  });

  it("teardown marks the site deleted and drops its content", async () => {
    await make();
    await setSchema(deps, "acme", { type: "object" }, {});
    await markDeleted(deps, "acme");
    expect((await deps.store.getSiteBySlug("acme"))?.status).toBe("deleted");
    expect(await deps.store.getContent("acme")).toBeNull();
    expect(effectiveStatus((await deps.store.getSiteBySlug("acme"))!, clock)).toBe("deleted");
  });
});

describe("content", () => {
  it("syncs schema, drafts, publishes, and scopes reads to the site token", async () => {
    const a = await make();
    const b = await make("other");
    await setSchema(deps, "acme", { type: "object" }, { hero: "Pozdravljeni" });
    expect(await readPublished(deps, { token: a.apiToken, slug: "acme" })).toEqual({ values: null });

    await saveDraft(deps, "acme", { hero: "Novo" }, "partner@spletne.com");
    expect(await readPublished(deps, { token: a.apiToken, slug: "acme" })).toEqual({ values: null }); // draft not live
    await publish(deps, "acme", "partner@spletne.com");
    expect(await readPublished(deps, { token: a.apiToken, slug: "acme" })).toEqual({ values: { hero: "Novo" } });

    expect(await readPublished(deps, { token: b.apiToken, slug: "acme" })).toBeNull();
    await setSchema(deps, "acme", { type: "object", v: 2 }, { hero: "Default" }); // resync keeps edits
    expect((await deps.store.getContent("acme"))?.draft).toEqual({ hero: "Novo" });
  });

  it("a resync drops keys the new schema removed and fills new required sections", async () => {
    await make();
    const str = { type: "string" };
    const v1 = { type: "object", properties: { nav: { type: "object", properties: { about: str, home: str } }, cta: { type: "object", properties: { quote: str, title: str } } } };
    await setSchema(deps, "acme", v1, { nav: { about: "O nas", home: "Domov" }, cta: { quote: "Q", title: "T" } });
    await saveDraft(deps, "acme", { nav: { about: "O nas", home: "Moj domov" }, cta: { quote: "Q", title: "Moj naslov" } }, "partner@spletne.com");

    const v2 = { type: "object", properties: { nav: { type: "object", properties: { home: str } }, cta: { type: "object", properties: { title: str } }, why: { type: "object", properties: { title: str } } } };
    await setSchema(deps, "acme", v2, { nav: { home: "Domov" }, cta: { title: "T" }, why: { title: "Zakaj" } });
    expect((await deps.store.getContent("acme"))?.draft).toEqual({ nav: { home: "Moj domov" }, cta: { title: "Moj naslov" }, why: { title: "Zakaj" } });
  });
});

describe("client password vault (admin display copy)", () => {
  const attempt = (c: Awaited<ReturnType<typeof make>>, password: string) =>
    verifySitePassword(deps, { token: c.apiToken, host: c.site.host, password, ip: "1.1.1.1" });

  it("round-trips, uses a fresh IV, and refuses a wrong key or tampering", () => {
    const a = sealSecret("SEL366", "k".repeat(32));
    const b = sealSecret("SEL366", "k".repeat(32));
    expect(a).not.toBe(b);
    expect(a).not.toContain("SEL366");
    expect(openSecret(a, "k".repeat(32))).toBe("SEL366");
    expect(openSecret(a, "x".repeat(32))).toBeNull();
    expect(openSecret(a.slice(0, -2) + "AA", "k".repeat(32))).toBeNull();
    expect(openSecret("garbage", "k".repeat(32))).toBeNull();
  });

  it("stores the initial password at creation and the latest one after each change", async () => {
    const c = await make();
    expect(await readClientPassword(deps, "acme")).toBe(c.password);
    const site = await deps.store.getSiteBySlug("acme");
    expect(site?.passwordSetAt).toEqual(clock);
    expect(site?.passwordCipher).not.toContain(c.password);
    advance(60_000);
    await rotatePassword(deps, "acme", "sel366");
    expect(await readClientPassword(deps, "acme")).toBe("SEL366");
    expect((await deps.store.getSiteBySlug("acme"))?.passwordSetAt).toEqual(clock);
  });

  it("returns null for sites without a stored copy, a different server secret, or a deleted site", async () => {
    await make();
    await deps.store.updateSite("acme", { passwordCipher: undefined });
    expect(await readClientPassword(deps, "acme")).toBeNull();
    const c2 = await make("beta");
    expect(await readClientPassword({ ...deps, codePepper: "q".repeat(32) }, "beta")).toBeNull();
    expect(await readClientPassword(deps, "beta")).toBe(c2.password);
    await markDeleted(deps, "beta");
    expect(await readClientPassword(deps, "beta")).toBeNull();
    expect(await readClientPassword(deps, "missing")).toBeNull();
  });

  it("the stored copy never replaces the hash check: a forged cipher does not log anyone in", async () => {
    const c = await make();
    await deps.store.updateSite("acme", { passwordCipher: sealSecret("HACK12", deps.codePepper) });
    expect(await attempt(c, "HACK12")).toMatchObject({ ok: false, reason: "invalid" });
    expect(await attempt(c, c.password)).toMatchObject({ ok: true });
  });
});

describe("client requests (delete / reserve)", () => {
  it("reports days left and open requests, scoped to the site token", async () => {
    const a = await make();
    const b = await make("other");
    expect(await getPreviewStatus(deps, { token: a.apiToken, slug: "acme" })).toEqual({
      host: "acme.spletne.com",
      status: "live",
      expiresAt: new Date(clock.getTime() + PREVIEW_DAYS * DAY).toISOString(),
      openRequests: [],
      previewDays: PREVIEW_DAYS,
      contactEmail: "owner@acme.si",
      businessName: "Acme d.o.o.",
      orderConfirmed: false,
    });
    expect(await getPreviewStatus(deps, { token: a.apiToken, slug: "other" })).toBeNull();
    expect(await getPreviewStatus(deps, { token: "nope", slug: "acme" })).toBeNull();
    await createRequest(deps, { token: a.apiToken, slug: "acme", kind: "reserve" });
    expect((await getPreviewStatus(deps, { token: a.apiToken, slug: "acme" }))?.openRequests).toEqual(["reserve"]);
    expect((await getPreviewStatus(deps, { token: b.apiToken, slug: "other" }))?.openRequests).toEqual([]);
  });

  it("stores a cleaned request with the client email, and ignores a second open one of the same kind", async () => {
    const a = await make();
    const first = await createRequest(deps, { token: a.apiToken, slug: "acme", kind: "delete", message: "Not\u0000 for us\r\nthanks", name: " Ana ", phone: "+386 1" });
    expect(first).toMatchObject({ ok: true, duplicate: false, request: { kind: "delete", status: "open", name: "Ana", contactEmail: "owner@acme.si", notified: false } });
    if (!first.ok || first.duplicate) throw new Error("expected a new request");
    expect(first.request.message).toBe("Not  for us\r\nthanks");
    expect(await createRequest(deps, { token: a.apiToken, slug: "acme", kind: "delete", message: "again" })).toEqual({ ok: true, duplicate: true });
    expect(await deps.store.listRequests({ slug: "acme" })).toHaveLength(1);
    // another kind is independent
    expect(await createRequest(deps, { token: a.apiToken, slug: "acme", kind: "reserve" })).toMatchObject({ ok: true, duplicate: false });
  });

  it("rejects a wrong token, a wrong slug and a deleted site as not found", async () => {
    const a = await make();
    expect(await createRequest(deps, { token: "x", slug: "acme", kind: "delete" })).toEqual({ ok: false, reason: "not_found" });
    expect(await createRequest(deps, { token: a.apiToken, slug: "other", kind: "delete" })).toEqual({ ok: false, reason: "not_found" });
    await markDeleted(deps, "acme");
    expect(await createRequest(deps, { token: a.apiToken, slug: "acme", kind: "delete" })).toEqual({ ok: false, reason: "not_found" });
  });

  it("limits new requests per site per hour", async () => {
    const a = await make();
    // Handling a request frees the "one open per kind" rule, so the limiter is what stops the sixth.
    for (let i = 0; i < REQUEST_LIMIT.max; i++) {
      const r = await createRequest(deps, { token: a.apiToken, slug: "acme", kind: "reserve" });
      if (!r.ok || r.duplicate) throw new Error("expected a new request");
      await markRequestHandled(deps, r.request.id, "p@x");
    }
    expect(await createRequest(deps, { token: a.apiToken, slug: "acme", kind: "reserve" })).toEqual({ ok: false, reason: "limited" });
    advance(REQUEST_LIMIT.windowMs + 1000);
    expect(await createRequest(deps, { token: a.apiToken, slug: "acme", kind: "reserve" })).toMatchObject({ ok: true });
  });

  it("marks handled with who and when; unknown id is false", async () => {
    const a = await make();
    const r = await createRequest(deps, { token: a.apiToken, slug: "acme", kind: "delete" });
    if (!r.ok || r.duplicate) throw new Error("expected a new request");
    expect(await markRequestHandled(deps, r.request.id, "p@x")).toBe(true);
    expect(await deps.store.getRequest(r.request.id)).toMatchObject({ status: "handled", handledBy: "p@x", handledAt: clock });
    expect(await markRequestHandled(deps, "nope", "p@x")).toBe(false);
    expect((await getPreviewStatus(deps, { token: a.apiToken, slug: "acme" }))?.openRequests).toEqual([]);
  });

  it("teardown leaves no personal data behind: requests dropped, name and email blanked", async () => {
    const a = await make();
    await createRequest(deps, { token: a.apiToken, slug: "acme", kind: "delete", message: "private reason", name: "Ana" });
    await markDeleted(deps, "acme");
    expect(await deps.store.listRequests({ slug: "acme" })).toEqual([]);
    expect(await deps.store.getSiteBySlug("acme")).toMatchObject({ status: "deleted", contactEmail: "", businessName: "(deleted)" });
  });

  it("cleanText strips control characters, keeps newlines only for multiline, and caps length", () => {
    expect(cleanText("a\u0007b\nc", 50)).toBe("a b c");
    expect(cleanText("a\u0007b\nc", 50, true)).toBe("a b\nc");
    expect(cleanText("  " + "x".repeat(20) + "  ", 5)).toBe("xxxxx");
    expect(DELETE_WITHIN_HOURS).toBe(24);
  });
});

describe("syncCodesFromPasswords (one-off migration)", () => {
  /** Rebuilds the state of a site created before the code became the password. */
  const legacy = async (slug: string, patch: Parameters<Deps["store"]["updateSite"]>[1] = {}) => {
    const c = await make(slug);
    await deps.store.updateSite(slug, { codeHash: hashCode(`OLD${slug}`.slice(0, 6).toUpperCase().padEnd(6, "2"), deps.codePepper), ...patch });
    return c;
  };

  it("dry run reports and writes nothing; apply makes the password open the preview", async () => {
    const a = await legacy("alpha");
    expect(await resolvePreviewCode(deps, { code: a.password, ip: "1.0.0.1" })).toEqual({ found: false });
    const dry = await syncCodesFromPasswords(deps, { apply: false });
    expect(dry.updated).toEqual(["alpha"]);
    expect(await resolvePreviewCode(deps, { code: a.password, ip: "1.0.0.2" })).toEqual({ found: false });
    const done = await syncCodesFromPasswords(deps, { apply: true });
    expect(done.updated).toEqual(["alpha"]);
    expect(await resolvePreviewCode(deps, { code: a.password, ip: "1.0.0.3" })).toMatchObject({ found: true, host: "alpha.spletne.com" });
    expect((await syncCodesFromPasswords(deps, { apply: true })).unchanged).toEqual(["alpha"]); // idempotent
  });

  it("skips what it cannot do and says why, slugs only", async () => {
    await legacy("nocipher", { passwordCipher: undefined });
    await legacy("badsecret", { passwordCipher: sealSecret("ABC234", "z".repeat(32)) });
    await legacy("long", { passwordCipher: sealSecret("ABC234XY", deps.codePepper) });
    const one = await legacy("one");
    await legacy("two", { passwordCipher: sealSecret(one.password, deps.codePepper) });
    await make("deleted");
    await markDeleted(deps, "deleted");
    const r = await syncCodesFromPasswords(deps, { apply: true });
    expect(r.noStoredPassword).toEqual(["nocipher"]);
    expect(r.undecryptable).toEqual(["badsecret"]);
    expect(r.notSixCharacters).toEqual(["long"]);
    expect(r.updated).toEqual(["one"]);
    expect(r.collisions).toEqual(["two"]);
    expect(JSON.stringify(r)).not.toContain(one.password);
  });
});

describe("password set starts the preview's days", () => {
  it("restarts PREVIEW_DAYS from the moment the password is set, keeps a draft a draft, and re-enables an ended preview", async () => {
    await make();
    advance(4 * DAY);
    await rotatePassword(deps, "acme");
    expect((await deps.store.getSiteBySlug("acme"))?.expiresAt).toEqual(new Date(clock.getTime() + PREVIEW_DAYS * DAY));

    await createSite(deps, { slug: "draft", businessName: "D", contactEmail: "d@d.si", status: "draft" });
    await rotatePassword(deps, "draft");
    expect((await deps.store.getSiteBySlug("draft"))?.status).toBe("draft");

    await deps.store.updateSite("acme", { status: "expired" });
    await rotatePassword(deps, "acme");
    expect((await deps.store.getSiteBySlug("acme"))?.status).toBe("live");
  });
});
