import { NextResponse, type NextRequest } from "next/server";
import { applySecurityHeaders, ROBOTS_TXT } from "./headers";
import { getRequestHost, safeNextPath } from "./request";
import { sessionCookieName, verifySession, type SessionClaims } from "./session";

export const GATE_PATH = "/gate";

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

  return async function proxy(request: NextRequest): Promise<NextResponse> {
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

    const res = NextResponse.next();
    applySecurityHeaders(res.headers);
    return res;
  };
}

/** Matcher that covers everything, including `_next/static` and assets. */
export const guardMatcher = "/:path*";
