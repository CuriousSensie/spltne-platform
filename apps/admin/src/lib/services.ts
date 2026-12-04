import {
  CODE_PATTERN,
  dummyPasswordCheck,
  generateApiToken,
  generateAccessPassword,
  hashCode,
  hashIp,
  hashPassword,
  hashToken,
  normalizeCode,
  normalizePassword,
  validateAccessPassword,
  openSecret,
  sealSecret,
  verifyPasswordHash,
} from "./crypto";
import { hostFor, validateSlug } from "./slug";
import { conformToSchema, type JsonSchema } from "./content-model";
import {
  DuplicateError, type RequestKind, type SiteRecord, type SiteRequest, type SiteStatus, type Store,
} from "./types";

export const PREVIEW_DAYS = 6;

/** A password the admin typed in was rejected; the message is safe to show. */
export class InvalidPasswordError extends Error {}
/** Another preview already uses this password (it doubles as the spletne.com code, which must be unique). */
export class PasswordInUseError extends Error {
  constructor() {
    super("That password is already used by another preview. Choose another one.");
    this.name = "PasswordInUseError";
  }
}
const DAY_MS = 24 * 60 * 60 * 1000;

/** 5 failures per (site, ip) in 15 minutes locks that ip out for the rest of the window. */
export const LOCKOUT = { maxFailures: 5, windowMs: 15 * 60 * 1000 };
/** Code guessing from spletne.com: 10 misses per ip per 15 minutes. */
export const CODE_LOCKOUT = { maxFailures: 10, windowMs: 15 * 60 * 1000 };
/**
 * The code is also the client password, and a guess hits ANY live preview, so there is a budget across all
 * visitors too: 300 misses per hour in total, then every lookup is refused until the window passes.
 */
export const CODE_GLOBAL_LOCKOUT = { maxFailures: 300, windowMs: 60 * 60 * 1000 };
const CODE_GLOBAL_KEY = "code|*";
/** A login ticket (spletne.com -> preview) is valid for one minute and one use. */
export const TICKET_TTL_MS = 60 * 1000;

export interface Deps {
  store: Store;
  rootDomain: string;
  codePepper: string;
  now?: () => Date;
}

const nowOf = (d: Deps) => (d.now ?? (() => new Date()))();

/** Records a login attempt for the visit log. Never lets a logging failure break the login itself. */
async function logLogin(deps: Deps, site: SiteRecord, method: "password" | "code", ok: boolean, ip: string | undefined): Promise<void> {
  try {
    await deps.store.insertLoginEvent({
      id: crypto.randomUUID(), slug: site.slug, at: nowOf(deps), method, ok,
      ipHash: ip ? hashIp(ip, deps.codePepper) : "",
    });
  } catch (error) {
    console.error("[admin] could not log a login attempt", { slug: site.slug, error });
  }
}

// ---------- verify (called by each site's gate) ----------

export type VerifyOutcome =
  | { ok: true; siteId: string; notAfter: number }
  | { ok: false; reason: "invalid" | "expired" | "locked"; retryAfterSec?: number };

/**
 * `token` authenticates the calling site, so attackers can't hit this endpoint
 * directly and skip the gate's own rate limiting and captcha.
 */
export async function verifySitePassword(
  deps: Deps,
  input: { token: string; host: string; password: string; ip: string },
): Promise<VerifyOutcome> {
  const now = nowOf(deps);
  const site = await deps.store.getSiteByTokenHash(hashToken(input.token));
  if (!site || site.host !== input.host.toLowerCase()) {
    await dummyPasswordCheck(input.password);
    return { ok: false, reason: "invalid" };
  }
  if (site.status === "deleted" || site.status === "expired" || site.expiresAt <= now) {
    return { ok: false, reason: "expired" };
  }

  const key = `login|${site.slug}|${input.ip}`;
  const since = new Date(now.getTime() - LOCKOUT.windowMs);
  const { count, last } = await deps.store.countFailures(key, since);
  if (count >= LOCKOUT.maxFailures && last) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((last.getTime() + LOCKOUT.windowMs - now.getTime()) / 1000),
    );
    return { ok: false, reason: "locked", retryAfterSec };
  }

  const good = await verifyPasswordHash(normalizePassword(input.password), site.passwordHash);
  if (!good) {
    await deps.store.recordFailure(key, now);
    await logLogin(deps, site, "password", false, input.ip);
    return { ok: false, reason: "invalid" };
  }
  await deps.store.clearFailures(key);
  await logLogin(deps, site, "password", true, input.ip);
  return { ok: true, siteId: site.id, notAfter: Math.floor(site.expiresAt.getTime() / 1000) };
}

// ---------- preview code (called by spletne.com) ----------

export type ResolveOutcome =
  | { found: true; host: string; /** One-time login pass; only for a preview that is live right now. */ ticket?: string }
  | { found: false; limited?: boolean; retryAfterSec?: number };

const retryAfter = (last: Date, windowMs: number, now: Date): number =>
  Math.max(1, Math.ceil((last.getTime() + windowMs - now.getTime()) / 1000));

/**
 * The client typed their password on spletne.com. Finds the preview, and for a live one also issues a login ticket
 * so the visitor lands inside the preview without typing it again.
 */
export async function resolvePreviewCode(
  deps: Deps,
  input: { code: string; ip: string },
): Promise<ResolveOutcome> {
  const now = nowOf(deps);
  const key = `code|${input.ip}`;
  const [mine, all] = await Promise.all([
    deps.store.countFailures(key, new Date(now.getTime() - CODE_LOCKOUT.windowMs)),
    deps.store.countFailures(CODE_GLOBAL_KEY, new Date(now.getTime() - CODE_GLOBAL_LOCKOUT.windowMs)),
  ]);
  if (mine.count >= CODE_LOCKOUT.maxFailures && mine.last) {
    return { found: false, limited: true, retryAfterSec: retryAfter(mine.last, CODE_LOCKOUT.windowMs, now) };
  }
  if (all.count >= CODE_GLOBAL_LOCKOUT.maxFailures && all.last) {
    return { found: false, limited: true, retryAfterSec: retryAfter(all.last, CODE_GLOBAL_LOCKOUT.windowMs, now) };
  }
  const code = normalizeCode(input.code);
  const site = CODE_PATTERN.test(code)
    ? await deps.store.getSiteByCodeHash(hashCode(code, deps.codePepper))
    : null;
  if (!site || site.status === "deleted" || site.status === "draft") {
    await Promise.all([deps.store.recordFailure(key, now), deps.store.recordFailure(CODE_GLOBAL_KEY, now)]);
    return { found: false };
  }
  await deps.store.clearFailures(key);
  if (site.status !== "live" || site.expiresAt <= now) return { found: true, host: site.host };
  const ticket = generateApiToken();
  await deps.store.insertTicket({ hash: hashToken(ticket), slug: site.slug, expiresAt: new Date(now.getTime() + TICKET_TTL_MS) });
  return { found: true, host: site.host, ticket };
}

/**
 * Called by a preview's gate when a visitor arrives with a ticket. Same site authentication as the password check
 * (the site's bearer token and its host); the ticket is used up whatever happens next.
 */
export async function redeemTicket(
  deps: Deps,
  input: { token: string; host: string; ticket: string; ip?: string },
): Promise<VerifyOutcome> {
  const now = nowOf(deps);
  const site = await deps.store.getSiteByTokenHash(hashToken(input.token));
  if (!site || site.host !== input.host.toLowerCase()) return { ok: false, reason: "invalid" };
  if (site.status === "deleted" || site.status === "expired" || site.expiresAt <= now) return { ok: false, reason: "expired" };
  if (!(await deps.store.consumeTicket(hashToken(input.ticket), site.slug, now))) return { ok: false, reason: "invalid" };
  await logLogin(deps, site, "code", true, input.ip);
  return { ok: true, siteId: site.id, notAfter: Math.floor(site.expiresAt.getTime() / 1000) };
}

// ---------- site management ----------

export interface CreatedSite {
  site: SiteRecord;
  /** Plaintext secrets: returned once, never stored. The password is also the code typed on spletne.com. */
  password: string;
  apiToken: string;
}

export async function createSite(
  deps: Deps,
  input: { slug: string; businessName: string; contactEmail: string; status?: "draft" | "live" },
): Promise<CreatedSite> {
  const slugError = validateSlug(input.slug);
  if (slugError) throw new Error(slugError);
  const now = nowOf(deps);
  const apiToken = generateApiToken();

  // The password doubles as the spletne.com code, which is unique; on the rare collision draw another password.
  for (let attempt = 0; attempt < 5; attempt++) {
    const password = generateAccessPassword();
    const site: SiteRecord = {
      id: crypto.randomUUID(),
      slug: input.slug,
      host: hostFor(input.slug, deps.rootDomain),
      businessName: input.businessName,
      contactEmail: input.contactEmail.toLowerCase(),
      passwordHash: await hashPassword(normalizePassword(password)),
      passwordCipher: sealSecret(password, deps.codePepper),
      passwordSetAt: now,
      codeHash: hashCode(password, deps.codePepper),
      apiTokenHash: hashToken(apiToken),
      status: input.status ?? "live",
      createdAt: now,
      expiresAt: new Date(now.getTime() + PREVIEW_DAYS * DAY_MS),
    };
    try {
      await deps.store.insertSite(site);
      return { site, password, apiToken };
    } catch (error) {
      if (error instanceof DuplicateError && error.field.toLowerCase().includes("code")) continue;
      throw error;
    }
  }
  throw new Error("Could not allocate a unique password");
}

/**
 * Sets the client password (also the code on spletne.com): the one the admin chose (validated), or a fresh random one.
 * Returned for one-time display. A typed password that another preview already uses is refused.
 *
 * Setting a password is the moment the client gets access, so the preview's PREVIEW_DAYS start now (not when the site
 * was scaffolded, which would eat into them while we design). It also switches an ended preview back on and closes an
 * open delete request, like `extendSite`.
 */
export async function rotatePassword(deps: Deps, slug: string, chosen?: string): Promise<string> {
  const custom = chosen?.trim();
  if (custom) {
    const problem = validateAccessPassword(custom);
    if (problem) throw new InvalidPasswordError(problem);
  }
  const site = await deps.store.getSiteBySlug(slug);
  if (!site || site.status === "deleted") throw new Error(`Unknown site: ${slug}`);
  for (let attempt = 0; attempt < 5; attempt++) {
    const password = custom ? normalizePassword(custom).toUpperCase() : generateAccessPassword();
    const now = nowOf(deps);
    try {
      const ok = await deps.store.updateSite(slug, {
        passwordHash: await hashPassword(normalizePassword(password)),
        passwordCipher: sealSecret(password, deps.codePepper),
        passwordSetAt: now,
        codeHash: hashCode(password, deps.codePepper),
        // Never shorten a preview the partner already extended.
        expiresAt: new Date(Math.max(site.expiresAt.getTime(), now.getTime() + PREVIEW_DAYS * DAY_MS)),
        ...(site.status === "expired" ? { status: "live" as const } : {}),
      });
      if (!ok) throw new Error(`Unknown site: ${slug}`);
      for (const request of await deps.store.listRequests({ slug, status: "open" })) {
        if (request.kind === "delete") await markRequestHandled(deps, request.id, "admin (new password set)");
      }
      return password;
    } catch (error) {
      if (error instanceof DuplicateError) {
        if (custom) throw new PasswordInUseError();
        continue;
      }
      throw error;
    }
  }
  throw new Error("Could not allocate a unique password");
}

/**
 * The current client password for display to a signed-in admin, or null when it is not available
 * (set before the encrypted copy existed, or the server secret changed). Callers must be admin-gated.
 */
export async function readClientPassword(deps: Deps, slug: string): Promise<string | null> {
  const site = await deps.store.getSiteBySlug(slug);
  if (!site?.passwordCipher || site.status === "deleted") return null;
  const plain = openSecret(site.passwordCipher, deps.codePepper);
  if (plain === null) console.error("[admin] stored client password could not be decrypted", { slug });
  return plain;
}

/** Most days an admin can add (or start with) in one go. */
export const EXTEND_DAYS_MAX = 365;

/** An admin-typed number of days: a whole number from 1 to EXTEND_DAYS_MAX. Throws a readable error otherwise. */
export function parseExtendDays(raw: unknown): number {
  const text = typeof raw === "string" ? raw.trim() : "";
  const days = /^\d{1,4}$/.test(text) ? Number(text) : NaN;
  if (!Number.isInteger(days) || days < 1 || days > EXTEND_DAYS_MAX) {
    throw new Error(`Enter a whole number of days from 1 to ${EXTEND_DAYS_MAX}.`);
  }
  return days;
}

/**
 * Adds `days` (default: a full preview) to a running preview, counted from its current expiry.
 * A preview that has ended (it ran out, an admin disabled it, or the client deleted it) is switched back on and starts
 * fresh: `days` from now, never "what was left + days". Re-enabling after a client's delete also restores the
 * spletne.com code the delete invalidated and closes the open delete request, so the block no longer shows the notice.
 */
export async function extendSite(deps: Deps, slug: string, days = PREVIEW_DAYS): Promise<Date> {
  if (!Number.isInteger(days) || days < 1 || days > EXTEND_DAYS_MAX) {
    throw new Error(`Days must be a whole number from 1 to ${EXTEND_DAYS_MAX}.`);
  }
  const site = await deps.store.getSiteBySlug(slug);
  if (!site || site.status === "deleted") throw new Error(`Unknown site: ${slug}`);
  const now = nowOf(deps);
  const ended = site.status === "expired" || site.expiresAt <= now;
  const base = ended ? now : site.expiresAt;
  const expiresAt = new Date(base.getTime() + days * DAY_MS);

  let codeHash: string | undefined;
  if (ended && site.codeHash.startsWith("revoked-")) codeHash = await restoredCodeHash(deps, site);

  await deps.store.updateSite(slug, { expiresAt, status: "live", ...(codeHash ? { codeHash } : {}) });
  if (ended) {
    for (const request of await deps.store.listRequests({ slug, status: "open" })) {
      if (request.kind === "delete") await markRequestHandled(deps, request.id, "admin (preview re-enabled)");
    }
  }
  return expiresAt;
}

/** The code a deleted-by-client preview had, rebuilt from its stored password; undefined (logged) when that is not possible. */
async function restoredCodeHash(deps: Deps, site: SiteRecord): Promise<string | undefined> {
  const password = site.passwordCipher ? openSecret(site.passwordCipher, deps.codePepper) : null;
  if (password === null || !CODE_PATTERN.test(normalizeCode(password))) {
    console.error("[admin] re-enabled a revoked preview, but its code cannot be restored: set a new password in the admin", { slug: site.slug });
    return undefined;
  }
  const codeHash = hashCode(password, deps.codePepper);
  const owner = await deps.store.getSiteByCodeHash(codeHash);
  if (owner && owner.slug !== site.slug) {
    console.error("[admin] re-enabled a revoked preview, but its code is now used by another preview: set a new password in the admin", { slug: site.slug });
    return undefined;
  }
  return codeHash;
}

// ---------- lifecycle (manual: extend / disable / teardown) ----------

/**
 * A preview locks itself at `expiresAt` (login refuses, sessions end), so the
 * stored status can lag behind. This is what the UI should show.
 */
export function effectiveStatus(site: Pick<SiteRecord, "status" | "expiresAt">, now: Date = new Date()): SiteStatus {
  if (site.status === "live" && site.expiresAt <= now) return "expired";
  return site.status;
}

/**
 * Called after the Vercel project was removed (see the `teardown` CLI command).
 * Nothing about the client may remain: content and requests are dropped and the personal fields of the
 * site record are blanked. The slug/host row stays as a tombstone so the address cannot be handed out again.
 */
export async function markDeleted(deps: Deps, slug: string): Promise<void> {
  const site = await deps.store.getSiteBySlug(slug);
  await deps.store.updateSite(slug, {
    status: "deleted",
    contactEmail: "",
    businessName: "(deleted)",
    // The password stops working as a code, and its value is free for another preview again.
    ...(site ? { codeHash: `deleted-${site.id}` } : {}),
  });
  await deps.store.deleteContent(slug);
  await deps.store.deleteRequestsFor(slug);
  await deps.store.deleteOrdersFor(slug);
  await deps.store.deleteVisitsFor(slug);
}

/**
 * The client pressed Delete. Access ends now: the site stops accepting its password and the preview code (login and
 * ticket refuse an expired site, and the sites' session check logs out anyone still inside). Idempotent. The content
 * and personal data stay until the manual teardown (within DELETE_WITHIN_HOURS), which calls `markDeleted`.
 */
export async function revokeSiteForDeletion(deps: Deps, slug: string): Promise<void> {
  const site = await deps.store.getSiteBySlug(slug);
  if (!site) throw new Error(`Unknown site: ${slug}`);
  if (site.status === "deleted") return;
  await deps.store.updateSite(slug, {
    status: "expired",
    // Not a valid code any more, so it cannot be typed on spletne.com either.
    codeHash: `revoked-${site.id}`,
  });
}

// ---------- one-off migration: earlier previews have a random code that is not their password ----------

export interface SyncCodesReport {
  /** Codes now (or, in a dry run, that would be) set from the stored password. */
  updated: string[];
  unchanged: string[];
  /** No stored copy of the password (set before it could be viewed): press "Set password" in the admin once. */
  noStoredPassword: string[];
  /** The stored password cannot be decrypted with the current server secret. */
  undecryptable: string[];
  /** Not exactly 6 letters/digits (set before the 6-character rule): set a new password in the admin. */
  notSixCharacters: string[];
  /** Another preview already has the same password: set a new one for one of them. */
  collisions: string[];
}

/**
 * Makes the spletne.com code of every live/draft/expired preview equal to its current password, using the encrypted
 * copy the admin keeps for display. Slugs only in the report, never passwords. Dry run unless `apply`.
 */
export async function syncCodesFromPasswords(deps: Deps, opts: { apply: boolean }): Promise<SyncCodesReport> {
  const report: SyncCodesReport = { updated: [], unchanged: [], noStoredPassword: [], undecryptable: [], notSixCharacters: [], collisions: [] };
  for (const site of await deps.store.listSites()) {
    if (site.status === "deleted") continue;
    if (!site.passwordCipher) { report.noStoredPassword.push(site.slug); continue; }
    const password = openSecret(site.passwordCipher, deps.codePepper);
    if (password === null) { report.undecryptable.push(site.slug); continue; }
    if (!CODE_PATTERN.test(normalizeCode(password))) { report.notSixCharacters.push(site.slug); continue; }
    const codeHash = hashCode(password, deps.codePepper);
    if (codeHash === site.codeHash) { report.unchanged.push(site.slug); continue; }
    const owner = await deps.store.getSiteByCodeHash(codeHash);
    if (owner && owner.slug !== site.slug) { report.collisions.push(site.slug); continue; }
    if (opts.apply) {
      try {
        await deps.store.updateSite(site.slug, { codeHash });
      } catch (error) {
        if (error instanceof DuplicateError) { report.collisions.push(site.slug); continue; }
        throw error;
      }
    }
    report.updated.push(site.slug);
  }
  return report;
}

// ---------- client requests (delete / reserve), sent from the preview's "next steps" block ----------

/** Per site: at most 5 new requests per hour, so a leaked session cannot flood our inbox. */
export const REQUEST_LIMIT = { max: 5, windowMs: 60 * 60 * 1000 };
/** Access ends the moment the client presses Delete; everything is then removed by hand within this many hours. Shown to the client and in the admin. */
export const DELETE_WITHIN_HOURS = 24;
export const REQUEST_MAX = { message: 1000, name: 120, phone: 40 } as const;

/** Trims, drops control characters (newlines and tabs stay in the message) and caps the length. */
export function cleanText(value: string, max: number, multiline = false): string {
  // eslint-disable-next-line no-control-regex -- the point is to strip control characters
  const stripped = value.replace(multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, " ");
  return stripped.trim().slice(0, max);
}

export interface PreviewStatus {
  host: string;
  status: SiteStatus;
  expiresAt: string;
  /** Kinds the client already sent and we have not handled yet. */
  openRequests: RequestKind[];
  /** Length of a preview in days, so the block's texts never hard-code it. */
  previewDays: number;
  /** Prefills the email field of the order form (only ever sent to this site's own server, with its token). */
  contactEmail: string;
  /** Prefills the company name in order step 2. */
  businessName: string;
  /** The client already confirmed the order (step 2). */
  orderConfirmed: boolean;
}

/** What the site's "next steps" block shows. The token only unlocks its own site (same rule as `readPublished`). */
export async function getPreviewStatus(
  deps: Deps,
  input: { token: string; slug: string },
): Promise<PreviewStatus | null> {
  const site = await deps.store.getSiteByTokenHash(hashToken(input.token));
  if (!site || site.slug !== input.slug || site.status === "deleted") return null;
  const open = await deps.store.listRequests({ slug: site.slug, status: "open" });
  return {
    host: site.host,
    status: effectiveStatus(site, nowOf(deps)),
    expiresAt: site.expiresAt.toISOString(),
    openRequests: [...new Set(open.map((r) => r.kind))],
    previewDays: PREVIEW_DAYS,
    contactEmail: site.contactEmail,
    businessName: site.businessName,
    orderConfirmed: (await deps.store.listOrders(site.slug)).length > 0,
  };
}

export type CreateRequestOutcome =
  | { ok: true; request: SiteRequest; site: SiteRecord; duplicate: false }
  | { ok: true; duplicate: true }
  | { ok: false; reason: "not_found" | "limited" };

/**
 * Stores a client request. One open request per kind: a second click does not create (or email) another;
 * the client can reply to our email instead.
 */
export async function createRequest(
  deps: Deps,
  input: {
    token: string; slug: string; kind: RequestKind; message?: string; name?: string; phone?: string;
    /** Order form: the email the client typed (validated by the caller). */
    email?: string;
    attachments?: string[];
  },
): Promise<CreateRequestOutcome> {
  const site = await deps.store.getSiteByTokenHash(hashToken(input.token));
  if (!site || site.slug !== input.slug || site.status === "deleted") return { ok: false, reason: "not_found" };
  const now = nowOf(deps);

  const open = await deps.store.listRequests({ slug: site.slug, status: "open" });
  if (open.some((r) => r.kind === input.kind)) return { ok: true, duplicate: true };

  const recent = await deps.store.countRequestsSince(site.slug, new Date(now.getTime() - REQUEST_LIMIT.windowMs));
  if (recent >= REQUEST_LIMIT.max) return { ok: false, reason: "limited" };

  const request: SiteRequest = {
    id: crypto.randomUUID(),
    slug: site.slug,
    kind: input.kind,
    status: "open",
    message: cleanText(input.message ?? "", REQUEST_MAX.message, true),
    name: cleanText(input.name ?? "", REQUEST_MAX.name),
    phone: cleanText(input.phone ?? "", REQUEST_MAX.phone),
    contactEmail: cleanText(input.email ?? "", 254).toLowerCase() || site.contactEmail,
    ...(input.attachments?.length ? { attachments: input.attachments.map((n) => cleanText(n, 100)) } : {}),
    createdAt: now,
    notified: false,
  };
  await deps.store.insertRequest(request);
  return { ok: true, request, site, duplicate: false };
}

export async function markRequestNotified(deps: Deps, id: string): Promise<void> {
  await deps.store.updateRequest(id, { notified: true });
}

/** Admin: mark a request as dealt with. Returns false when it does not exist. */
export async function markRequestHandled(deps: Deps, id: string, by: string): Promise<boolean> {
  return deps.store.updateRequest(id, { status: "handled", handledAt: nowOf(deps), handledBy: by });
}

// ---------- content ----------

export async function setSchema(
  deps: Deps,
  slug: string,
  schemaJson: Record<string, unknown>,
  defaults: unknown,
): Promise<void> {
  const site = await deps.store.getSiteBySlug(slug);
  if (!site) throw new Error(`Unknown site: ${slug}`);
  const existing = await deps.store.getContent(slug);
  await deps.store.upsertContent(slug, {
    schemaJson,
    defaults,
    // First sync seeds the draft; later syncs keep the partner's edits but drop keys the new schema removed.
    draft: existing?.draft === undefined || existing.draft === null
      ? defaults
      : conformToSchema(schemaJson as JsonSchema, existing.draft, defaults),
    updatedAt: nowOf(deps),
    updatedBy: existing?.updatedBy ?? "system",
  });
}

export async function saveDraft(deps: Deps, slug: string, values: unknown, by: string): Promise<void> {
  await deps.store.upsertContent(slug, { draft: values, updatedAt: nowOf(deps), updatedBy: by });
}

export async function publish(deps: Deps, slug: string, by: string): Promise<void> {
  const content = await deps.store.getContent(slug);
  if (!content) throw new Error(`No content for ${slug}`);
  await deps.store.upsertContent(slug, {
    published: content.draft,
    publishedAt: nowOf(deps),
    updatedBy: by,
  });
}

/** What a site reads: published values only; null until the first publish. */
export async function readPublished(
  deps: Deps,
  input: { token: string; slug: string },
): Promise<{ values: unknown } | null> {
  const site = await deps.store.getSiteByTokenHash(hashToken(input.token));
  // The token only unlocks its own site's content.
  if (!site || site.slug !== input.slug || site.status === "deleted") return null;
  const content = await deps.store.getContent(site.slug);
  return { values: content?.published ?? null };
}

// ---------- access management ----------

export async function disableSite(deps: Deps, slug: string): Promise<void> {
  const ok = await deps.store.updateSite(slug, { status: "expired" });
  if (!ok) throw new Error(`Unknown site: ${slug}`);
}
