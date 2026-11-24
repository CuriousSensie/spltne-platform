import { SignJWT, jwtVerify } from "jose";

const ISSUER = "spletne-guard";
const MIN_SECRET_LENGTH = 32;

export interface SessionClaims {
  siteId: string;
  host: string;
  /** Unique id, handy for audit logs and future revocation lists. */
  jti: string;
}

export interface SignSessionInput {
  siteId: string;
  host: string;
  secret: string;
  /** Session lifetime in seconds. */
  ttlSeconds: number;
  /** Epoch seconds; the session never outlives this (the site's expiry). */
  notAfter?: number;
}

function toKey(secret: string): Uint8Array {
  if (secret.length < MIN_SECRET_LENGTH) {
    throw new Error(
      `Session secret must be at least ${MIN_SECRET_LENGTH} characters`,
    );
  }
  return new TextEncoder().encode(secret);
}

/**
 * Cookie name. `__Host-` forces Secure + Path=/ + no Domain, so the browser
 * refuses to share the cookie with other subdomains of spletne.com.
 * Plain HTTP (local dev) can't set Secure cookies, so it gets the bare name.
 */
export function sessionCookieName(secure: boolean): string {
  return secure ? "__Host-spl_session" : "spl_session";
}

export async function signSession(input: SignSessionInput): Promise<{
  token: string;
  expiresAt: number;
}> {
  const now = Math.floor(Date.now() / 1000);
  let expiresAt = now + input.ttlSeconds;
  if (input.notAfter !== undefined) {
    expiresAt = Math.min(expiresAt, input.notAfter);
  }
  if (expiresAt <= now) {
    throw new Error("Session would already be expired");
  }
  const token = await new SignJWT({ siteId: input.siteId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(ISSUER)
    // Audience = exact host: a token minted for one site is useless on another,
    // even if two sites were ever misconfigured with the same secret.
    .setAudience(input.host)
    .setJti(crypto.randomUUID())
    .setIssuedAt(now)
    .setExpirationTime(expiresAt)
    .sign(toKey(input.secret));
  return { token, expiresAt };
}

/** Returns the claims for a valid token, or null for anything else. */
export async function verifySession(
  token: string,
  opts: { secret: string; host: string },
): Promise<SessionClaims | null> {
  try {
    const { payload } = await jwtVerify(token, toKey(opts.secret), {
      issuer: ISSUER,
      audience: opts.host,
      algorithms: ["HS256"],
    });
    if (typeof payload["siteId"] !== "string" || !payload.jti) return null;
    return { siteId: payload["siteId"], host: opts.host, jti: payload.jti };
  } catch (error) {
    // Bad signature, expired, wrong audience, malformed: all mean "not logged in".
    // A misconfigured secret is a deployment bug, though, so don't hide that.
    if (error instanceof Error && error.message.includes("at least")) throw error;
    return null;
  }
}
