import { NextResponse, type NextRequest } from "next/server";
import { applySecurityHeaders, ROBOTS_TXT } from "./headers";
import { isSameOriginPost } from "./gate";
import { getClientIp, getGeo, getRequestHost, isDocumentView, safeNextPath } from "./request";
import { sessionCookieName, verifySession, type SessionClaims } from "./session";
import { createVisitReporter, parseEngagement, STAFF_COOKIE, type VisitReporterOptions } from "./visits";

export const GATE_PATH = "/gate";
/** The shared beacon (`@spletne/next-steps`) posts here; the proxy answers it, so sites need no route file. */
export const BEACON_PATH = "/__spl/t";
const BEACON_MAX_BYTES = 1024;

export interface GuardOptions {
  /** Per-site secret, >= 32 chars. */
  secret: string;
  /** Use `__Host-` cookie + Secure. False only for local http dev. */
  secureCookie?: boolean;
  /**
   * Optional extra check on a valid session, e.g. a cached control-plane call
   * that returns false once the site is expired or the password was rotated.
   */
  checkSession?: (claims: SessionClaims) => Promise<boolean>;
  /**
   * Machine-to-machine escape hatch (e.g. the control plane calling
   * `/api/revalidate`). Return true only after verifying a secret yourself;
   * the route handler must verify it again.
   */
  bypass?: (request: NextRequest) => boolean | Promise<boolean>;
  /**
   * Tells the control plane when the client opens their preview (one report per signed-in page load) and relays the
   * beacon's time / scroll / tap numbers. Reporting never delays or breaks a page. Every site sets this.
   */
  visits?: Omit<VisitReporterOptions, "fetchImpl"> & { fetchImpl?: typeof fetch };
}

/** The part of Next's `NextFetchEvent` we use. */
export interface WaitUntil {
  waitUntil(promise: Promise<unknown>): void;
}

function wantsDocument(request: NextRequest): boolean {
  return (
    request.method === "GET" &&
    (request.headers.get("accept") ?? "").includes("text/html")
  );
}

/**
 * Build the `proxy` function for a preview site. Everything except the
 * gate and robots.txt requires a valid session: pages, `_next/static`
 * chunks, images, server actions. Nothing of the site is served before login.
 */
export function createGuard(options: GuardOptions) {
  const cookieName = sessionCookieName(options.secureCookie ?? true);
  const reporter = options.visits ? createVisitReporter(options.visits) : null;
  const background = (event: WaitUntil | undefined, work: Promise<void>): void => {
    if (event) event.waitUntil(work);
    else void work;
  };

  return async function proxy(request: NextRequest, event?: WaitUntil): Promise<NextResponse> {
    const { pathname, search } = request.nextUrl;

    if (pathname === "/robots.txt") {
      const res = new NextResponse(ROBOTS_TXT, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
      applySecurityHeaders(res.headers);
      return res;
    }

    // The gate is a route handler returning raw HTML (no site JS/CSS).
    if (pathname === GATE_PATH) {
      const res = NextResponse.next();
      applySecurityHeaders(res.headers);
      return res;
    }

    if (options.bypass && (await options.bypass(request))) {
      const res = NextResponse.next();
      applySecurityHeaders(res.headers);
      return res;
    }

    const host = getRequestHost(request.headers);
    const token = request.cookies.get(cookieName)?.value;
    const claims = token
      ? await verifySession(token, { secret: options.secret, host })
      : null;
    const valid = claims && (!options.checkSession || (await options.checkSession(claims)));

    if (!claims || !valid) {
      if (wantsDocument(request)) {
        const url = request.nextUrl.clone();
        url.pathname = GATE_PATH;
        url.search = "";
        const next = safeNextPath(pathname + search);
        if (next !== "/") url.searchParams.set("next", next);
        const res = NextResponse.redirect(url, 303);
        applySecurityHeaders(res.headers);
        return res;
      }
      const res = new NextResponse("Unauthorized", { status: 401 });
      applySecurityHeaders(res.headers);
      return res;
    }

    if (reporter) {
      const sid = claims.jti;
      if (request.method === "POST" && pathname === BEACON_PATH) {
        // The beacon: numbers only, from a browser that holds a valid session. Same-origin posts only.
        const res = new NextResponse(null, { status: 204 });
        applySecurityHeaders(res.headers);
        if (!isSameOriginPost(request.headers, host)) return new NextResponse("Forbidden", { status: 403 });
        const length = Number(request.headers.get("content-length") ?? "0");
        if (length > BEACON_MAX_BYTES) return new NextResponse("Payload too large", { status: 413 });
        const parsed = parseEngagement(await request.json().catch(() => null));
        if (parsed) background(event, reporter.engagement({ sid, ...parsed }));
        return res;
      }
      if (isDocumentView(request.method, request.headers)) {
        background(
          event,
          reporter.visit({
            sid,
            ip: getClientIp(request.headers),
            userAgent: (request.headers.get("user-agent") ?? "").slice(0, 400),
            ...getGeo(request.headers),
            staff: request.cookies.get(STAFF_COOKIE)?.value,
          }),
        );
      }
    }

    const res = NextResponse.next();
    applySecurityHeaders(res.headers);
    return res;
  };
}

/** Matcher that covers everything, including `_next/static` and assets. */
export const guardMatcher = "/:path*";
