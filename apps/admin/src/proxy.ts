import { NextResponse, type NextRequest } from "next/server";
import { adminCookieName, verifyAdminToken } from "@/lib/admin-session";

/** Convenience redirect only; pages and server actions re-check the session themselves. */
export async function proxy(request: NextRequest) {
  const token = request.cookies.get(adminCookieName())?.value;
  if (token && (await verifyAdminToken(token))) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  // API routes authenticate with bearer keys; /login and static assets are public.
  matcher: ["/((?!api/|login|_next/static|_next/image|favicon.ico).*)"],
};
