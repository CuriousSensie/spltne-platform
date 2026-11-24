import {
  CODE_PATTERN,
  dummyPasswordCheck,
  generateApiToken,
  generatePassword,
  generatePreviewCode,
  hashCode,
  hashPassword,
  hashToken,
  normalizeCode,
  normalizePassword,
  verifyPasswordHash,
} from "./crypto";
import { hostFor, validateSlug } from "./slug";
import { DuplicateError, type SiteRecord, type Store } from "./types";

export const PREVIEW_DAYS = 14;
export const GRACE_DAYS = 7;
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
  const password = generatePassword();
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

export async function rotatePassword(deps: Deps, slug: string): Promise<string> {
  const password = generatePassword();
  const ok = await deps.store.updateSite(slug, {
    passwordHash: await hashPassword(normalizePassword(password)),
  });
  if (!ok) throw new Error(`Unknown site: ${slug}`);
  return password;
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

// ---------- lifecycle ----------

export interface SweepResult {
  expired: string[];
  toTeardown: string[];
}

/**
 * Day 14: lock (status=expired). After the grace period: mark deleted and
 * return the slugs whose Vercel project must be torn down by the caller.
 * Marking `deleted` only after teardown succeeds is the caller's job via
 * `markDeleted`, so a failed teardown is retried on the next run.
 */
export async function sweepExpired(deps: Deps): Promise<SweepResult> {
  const now = nowOf(deps);
  const result: SweepResult = { expired: [], toTeardown: [] };
  for (const site of await deps.store.listSites()) {
    if (site.status === "deleted") continue;
    const graceEnds = site.expiresAt.getTime() + GRACE_DAYS * DAY_MS;
    if (now.getTime() >= graceEnds) {
      result.toTeardown.push(site.slug);
    } else if (site.expiresAt <= now && site.status !== "expired") {
      await deps.store.updateSite(site.slug, { status: "expired" });
      result.expired.push(site.slug);
    }
  }
  return result;
}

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
