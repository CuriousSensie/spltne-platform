import {
  CODE_PATTERN,
  dummyPasswordCheck,
  generateApiToken,
  generateAccessPassword,
  generatePreviewCode,
  hashCode,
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
import { DuplicateError, type SiteRecord, type SiteStatus, type Store } from "./types";

export const PREVIEW_DAYS = 14;

/** A password the admin typed in was rejected; the message is safe to show. */
export class InvalidPasswordError extends Error {}
const DAY_MS = 24 * 60 * 60 * 1000;

/** 5 failures per (site, ip) in 15 minutes locks that ip out for the rest of the window. */
export const LOCKOUT = { maxFailures: 5, windowMs: 15 * 60 * 1000 };
/** Preview-code guessing from spletne.com: 10 misses per ip per 15 minutes. */
export const CODE_LOCKOUT = { maxFailures: 10, windowMs: 15 * 60 * 1000 };

export interface Deps {
  store: Store;
  rootDomain: string;
  codePepper: string;
  now?: () => Date;
}

const nowOf = (d: Deps) => (d.now ?? (() => new Date()))();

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
    return { ok: false, reason: "invalid" };
  }
  await deps.store.clearFailures(key);
  return { ok: true, siteId: site.id, notAfter: Math.floor(site.expiresAt.getTime() / 1000) };
}

// ---------- preview code (called by spletne.com) ----------

export type ResolveOutcome =
  | { found: true; host: string }
  | { found: false; limited?: boolean; retryAfterSec?: number };

export async function resolvePreviewCode(
  deps: Deps,
  input: { code: string; ip: string },
): Promise<ResolveOutcome> {
  const now = nowOf(deps);
  const key = `code|${input.ip}`;
  const { count, last } = await deps.store.countFailures(
    key,
    new Date(now.getTime() - CODE_LOCKOUT.windowMs),
  );
  if (count >= CODE_LOCKOUT.maxFailures && last) {
    return {
      found: false,
      limited: true,
      retryAfterSec: Math.max(1, Math.ceil((last.getTime() + CODE_LOCKOUT.windowMs - now.getTime()) / 1000)),
    };
  }
  const code = normalizeCode(input.code);
  const site = CODE_PATTERN.test(code)
    ? await deps.store.getSiteByCodeHash(hashCode(code, deps.codePepper))
    : null;
  if (!site || site.status === "deleted" || site.status === "draft") {
    await deps.store.recordFailure(key, now);
    return { found: false };
  }
  await deps.store.clearFailures(key);
  return { found: true, host: site.host };
}

// ---------- site management ----------

export interface CreatedSite {
  site: SiteRecord;
  /** Plaintext secrets: returned once, never stored. */
  password: string;
  code: string;
  apiToken: string;
}

export async function createSite(
  deps: Deps,
  input: { slug: string; businessName: string; contactEmail: string; status?: "draft" | "live" },
): Promise<CreatedSite> {
  const slugError = validateSlug(input.slug);
  if (slugError) throw new Error(slugError);
  const now = nowOf(deps);
  const password = generateAccessPassword();
  const apiToken = generateApiToken();

  // Codes are short; on the rare unique-index collision, draw a new one.
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generatePreviewCode();
    const site: SiteRecord = {
      id: crypto.randomUUID(),
      slug: input.slug,
      host: hostFor(input.slug, deps.rootDomain),
      businessName: input.businessName,
      contactEmail: input.contactEmail.toLowerCase(),
      passwordHash: await hashPassword(normalizePassword(password)),
      passwordCipher: sealSecret(password, deps.codePepper),
      passwordSetAt: now,
      codeHash: hashCode(code, deps.codePepper),
      apiTokenHash: hashToken(apiToken),
      status: input.status ?? "live",
      createdAt: now,
      expiresAt: new Date(now.getTime() + PREVIEW_DAYS * DAY_MS),
    };
    try {
      await deps.store.insertSite(site);
      return { site, password, code, apiToken };
    } catch (error) {
      if (error instanceof DuplicateError && error.field.toLowerCase().includes("code")) continue;
      throw error;
    }
  }
  throw new Error("Could not allocate a unique preview code");
}

/** Sets the client password: the one the admin chose (validated), or a fresh random one. Returned for one-time display. */
export async function rotatePassword(deps: Deps, slug: string, chosen?: string): Promise<string> {
  const custom = chosen?.trim();
  if (custom) {
    const problem = validateAccessPassword(custom);
    if (problem) throw new InvalidPasswordError(problem);
  }
  const password = custom ? normalizePassword(custom).toUpperCase() : generateAccessPassword();
  const ok = await deps.store.updateSite(slug, {
    passwordHash: await hashPassword(normalizePassword(password)),
    passwordCipher: sealSecret(password, deps.codePepper),
    passwordSetAt: nowOf(deps),
  });
  if (!ok) throw new Error(`Unknown site: ${slug}`);
  return password;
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

export async function extendSite(deps: Deps, slug: string, days = PREVIEW_DAYS): Promise<Date> {
  const site = await deps.store.getSiteBySlug(slug);
  if (!site || site.status === "deleted") throw new Error(`Unknown site: ${slug}`);
  const now = nowOf(deps);
  // Extending counts from now (or the current expiry if still running).
  const base = site.expiresAt > now ? site.expiresAt : now;
  const expiresAt = new Date(base.getTime() + days * DAY_MS);
  await deps.store.updateSite(slug, { expiresAt, status: "live" });
  return expiresAt;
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

/** Called after the Vercel project was removed (see the `teardown` CLI command). */
export async function markDeleted(deps: Deps, slug: string): Promise<void> {
  await deps.store.updateSite(slug, { status: "deleted" });
  await deps.store.deleteContent(slug);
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
    // First sync seeds the draft; later syncs keep the partner's edits.
    draft: existing?.draft ?? defaults,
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

/** New preview code for spletne.com. Old one stops working immediately. */
export async function rotateCode(deps: Deps, slug: string): Promise<string> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generatePreviewCode();
    try {
      const ok = await deps.store.updateSite(slug, { codeHash: hashCode(code, deps.codePepper) });
      if (!ok) throw new Error(`Unknown site: ${slug}`);
      return code;
    } catch (error) {
      if (error instanceof DuplicateError) continue;
      throw error;
    }
  }
  throw new Error("Could not allocate a unique preview code");
}

export async function disableSite(deps: Deps, slug: string): Promise<void> {
  const ok = await deps.store.updateSite(slug, { status: "expired" });
  if (!ok) throw new Error(`Unknown site: ${slug}`);
}
