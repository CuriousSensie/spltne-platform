import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { createGuard, createStatusCheck, verifyBearer } from "@spletne/guard";
import { env } from "@/lib/env";

const sessionIsLive = createStatusCheck({ baseUrl: env.controlPlaneUrl, slug: env.slug, token: env.apiToken });

const guard = createGuard({
  secret: env.sessionSecret,
  secureCookie: env.secureCookie,
  // Ends a session within seconds of the preview being revoked (the client pressed Delete), not only at cookie expiry.
  checkSession: () => sessionIsLive(),
  // Tells us (in the admin) when the client opens their preview; never delays or breaks a page.
  visits: { baseUrl: env.controlPlaneUrl, slug: env.slug, token: env.apiToken },
  // The control plane tells us to refresh content after a publish.
  bypass: (request) =>
    request.method === "POST" &&
    request.nextUrl.pathname === "/api/revalidate" &&
    verifyBearer(request.headers, env.revalidateToken),
});

export async function proxy(request: NextRequest, event: NextFetchEvent) {
  // `next dev` only (NODE_ENV is "production" on Vercel and in `next start`), so
  // designs can be worked on at http://localhost:3000 without the gate.
  if (process.env.NODE_ENV === "development" && process.env.SITE_DEV_BYPASS === "1") {
    return NextResponse.next();
  }
  return guard(request, event);
}

export const config = {
  // Everything, including _next/static and assets: nothing is served before login.
  matcher: "/:path*",
};
