import { randomUUID } from "node:crypto";
import { hashIp, hashToken } from "./crypto";
import type { Deps } from "./services";
import type { DeviceClass, SiteRecord, VisitRecord } from "./types";

/** A visit ends after 30 minutes without a page view or beacon. */
export const VISIT_GAP_MS = 30 * 60 * 1000;
const MAX_ACTIVE_SEC = 4 * 60 * 60;
const MAX_TAPS = 50;

/** Coarse device and browser from the User-Agent: enough to tell two devices apart, nothing more. */
export function describeUserAgent(ua: string): { device: DeviceClass; browser: string } {
  const device: DeviceClass = /iPad|Tablet|Android(?!.*Mobile)/i.test(ua)
    ? "tablet"
    : /Mobi|iPhone|Android/i.test(ua)
      ? "mobile"
      : /Windows|Macintosh|X11|Linux|CrOS/i.test(ua)
        ? "desktop"
        : "other";
  const browser = /FBAN|FBAV/.test(ua) ? "Facebook app"
    : /Instagram/.test(ua) ? "Instagram app"
    : /Edg\//.test(ua) ? "Edge"
    : /OPR\/|Opera/.test(ua) ? "Opera"
    : /Firefox|FxiOS/.test(ua) ? "Firefox"
    : /Chrome|CriOS/.test(ua) ? "Chrome"
    : /Safari/.test(ua) ? "Safari"
    : "Other";
  return { device, browser };
}

async function siteForToken(deps: Deps, token: string, slug: string): Promise<SiteRecord | null> {
  const site = await deps.store.getSiteByTokenHash(hashToken(token));
  // The token only unlocks its own site (same rule as the status and content endpoints).
  return site && site.slug === slug && site.status !== "deleted" ? site : null;
}

export interface VisitInput {
  token: string;
  slug: string;
  /** The session's jti, from the site's verified cookie. */
  sid: string;
  ip: string;
  userAgent: string;
  country?: string;
  city?: string;
  /** The `spl_staff` cookie was valid on this request. */
  staff: boolean;
}

/** One document view in a signed-in session. Starts a new visit after 30 quiet minutes. Returns false for an unknown site. */
export async function recordVisit(deps: Deps, input: VisitInput): Promise<boolean> {
  const site = await siteForToken(deps, input.token, input.slug);
  if (!site) return false;
  const now = (deps.now ?? (() => new Date()))();
  const latest = await deps.store.getLatestVisit(site.slug, input.sid);
  if (latest && now.getTime() - latest.lastSeenAt.getTime() <= VISIT_GAP_MS) {
    await deps.store.updateVisit(latest.id, { set: { lastSeenAt: now }, inc: { pageviews: 1 } });
    return true;
  }
  const { device, browser } = describeUserAgent(input.userAgent);
  const visit: VisitRecord = {
    id: randomUUID(),
    slug: site.slug,
    sid: input.sid,
    startedAt: now,
    lastSeenAt: now,
    pageviews: 1,
    activeSec: 0,
    maxScroll: 0,
    taps: { phone: 0, email: 0, cta: 0 },
    country: (input.country ?? "").slice(0, 2).toUpperCase(),
    city: (input.city ?? "").slice(0, 80),
    device,
    browser,
    ipHash: hashIp(input.ip, deps.codePepper),
    internal: input.staff,
    seen: input.staff,
  };
  await deps.store.insertVisit(visit);
  return true;
}

export interface EngagementInput {
  token: string;
  slug: string;
  sid: string;
  /** Seconds the tab was visible and active since the last report. */
  activeSec: number;
  /** Percent of the page scrolled, 0 to 100. */
  maxScroll: number;
  taps: { phone: number; email: number; cta: number };
}

const clamp = (n: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, Number.isFinite(n) ? Math.round(n) : lo));

/** Time on page, scroll depth and taps from the site's beacon. Added to the session's newest visit. */
export async function recordEngagement(deps: Deps, input: EngagementInput): Promise<boolean> {
  const site = await siteForToken(deps, input.token, input.slug);
  if (!site) return false;
  const latest = await deps.store.getLatestVisit(site.slug, input.sid);
  if (!latest) return false;
  const now = (deps.now ?? (() => new Date()))();
  await deps.store.updateVisit(latest.id, {
    set: { lastSeenAt: now },
    inc: {
      activeSec: clamp(input.activeSec, 0, MAX_ACTIVE_SEC),
      phone: clamp(input.taps.phone, 0, MAX_TAPS),
      email: clamp(input.taps.email, 0, MAX_TAPS),
      cta: clamp(input.taps.cta, 0, MAX_TAPS),
    },
    max: { maxScroll: clamp(input.maxScroll, 0, 100) },
  });
  return true;
}
