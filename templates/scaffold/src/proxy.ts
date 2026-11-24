import type { NextRequest } from "next/server";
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
  return guard(request);
}

export const config = {
  // Everything, including _next/static and assets: nothing is served before login.
  matcher: "/:path*",
};
