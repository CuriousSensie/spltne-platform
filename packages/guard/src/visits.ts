/**
 * Reports "the client opened their preview" to the control plane. Fire-and-forget: a slow or failing control plane
 * must never delay or break a page, so every call swallows (and logs) its errors and is capped at 2 seconds.
 */
export interface VisitReporterOptions {
  /** e.g. https://app.spletne.com */
  baseUrl: string;
  slug: string;
  /** The site's own bearer token (server only). */
  token: string;
  fetchImpl?: typeof fetch;
}

export interface VisitPayload {
  /** The session's jti, from the verified cookie. */
  sid: string;
  ip: string;
  userAgent: string;
  country?: string;
  city?: string;
  /** Raw value of the `spl_staff` cookie; the control plane verifies it. */
  staff?: string;
}

export interface EngagementPayload {
  sid: string;
  activeSec: number;
  maxScroll: number;
  taps: { phone: number; email: number; cta: number };
}

export interface VisitReporter {
  visit(payload: VisitPayload): Promise<void>;
  engagement(payload: EngagementPayload): Promise<void>;
}

export const STAFF_COOKIE = "spl_staff";

export function createVisitReporter(options: VisitReporterOptions): VisitReporter {
  const doFetch = options.fetchImpl ?? fetch;
  const base = `${options.baseUrl.replace(/\/$/, "")}/api/sites/${encodeURIComponent(options.slug)}`;

  async function post(path: string, body: unknown): Promise<void> {
    try {
      const res = await doFetch(`${base}${path}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${options.token}`, "Content-Type": "application/json" },
        body: JSON.stringify(body),
        cache: "no-store",
        signal: AbortSignal.timeout(2000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch (error) {
      console.error(`[guard] could not report ${path.slice(1)}`, error);
    }
  }

  return {
    visit: (payload) => post("/visit", payload),
    engagement: (payload) => post("/engagement", payload),
  };
}

/** Reads the engagement numbers a browser sent; anything odd becomes 0 (the control plane clamps again). */
export function parseEngagement(raw: unknown): Omit<EngagementPayload, "sid"> | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  const num = (v: unknown, max: number): number => (typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(0, Math.round(v))) : 0);
  const t = typeof r.taps === "object" && r.taps !== null ? (r.taps as Record<string, unknown>) : {};
  return {
    activeSec: num(r.activeSec, 14_400),
    maxScroll: num(r.maxScroll, 100),
    taps: { phone: num(t.phone, 50), email: num(t.email, 50), cta: num(t.cta, 50) },
  };
}
