import { NextResponse, type NextRequest } from "next/server";
import { createGuard, verifyBearer } from "@spletne/guard";
import { env } from "@/lib/env";

const guard = createGuard({
  secret: env.sessionSecret,
  secureCookie: env.secureCookie,
  // The control plane tells us to refresh content after a publish.
  bypass: (request) =>
    request.method === "POST" &&
    request.nextUrl.pathname === "/api/revalidate" &&
    verifyBearer(request.headers, env.revalidateToken),
});

export async function proxy(request: NextRequest) {
  // `next dev` only (NODE_ENV is "production" on Vercel and in `next start`), so
  // designs can be worked on at http://localhost:3000 without the gate.
  if (process.env.NODE_ENV === "development" && process.env.SITE_DEV_BYPASS === "1") {
    return NextResponse.next();
  }
  return guard(request);
}

export const config = {
  // Everything, including _next/static and assets: nothing is served before login.
  matcher: "/:path*",
};
