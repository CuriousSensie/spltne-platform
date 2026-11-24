import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { requireEnv } from "./runtime";

const ISSUER = "spletne-admin";
const TTL_SECONDS = 8 * 60 * 60;

/** Secure (+ `__Host-`) cookies everywhere except local plain-http testing. */
export const secureCookies = (): boolean =>
  process.env.NODE_ENV === "production" && !process.env.ADMIN_INSECURE_COOKIES;

export const adminCookieName = () => (secureCookies() ? "__Host-spl_admin" : "spl_admin");

const key = () => new TextEncoder().encode(requireEnv("ADMIN_SESSION_SECRET"));

export async function signAdminSession(email: string): Promise<{ token: string; expires: Date }> {
  const exp = Math.floor(Date.now() / 1000) + TTL_SECONDS;
  const token = await new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(ISSUER)
    .setIssuedAt()
    .setExpirationTime(exp)
    .sign(key());
  return { token, expires: new Date(exp * 1000) };
}

export async function verifyAdminToken(token: string): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, key(), { issuer: ISSUER, algorithms: ["HS256"] });
    return typeof payload["email"] === "string" ? payload["email"] : null;
  } catch {
    return null; // expired or tampered: treat as logged out
  }
}

export async function getAdminEmail(): Promise<string | null> {
  const token = (await cookies()).get(adminCookieName())?.value;
  return token ? verifyAdminToken(token) : null;
}

/** Every page and every server action calls this itself; the proxy is only a convenience redirect. */
export async function requireAdmin(): Promise<string> {
  const email = await getAdminEmail();
  if (!email) redirect("/login");
  return email;
}
