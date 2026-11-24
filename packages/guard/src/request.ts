/** The host exactly as the browser addressed it (lowercased). */
export function getRequestHost(headers: Headers): string {
  return (headers.get("host") ?? "").toLowerCase();
}

/** Vercel overwrites these headers, so they're trustworthy there. */
export function getClientIp(headers: Headers): string {
  const real = headers.get("x-real-ip");
  if (real) return real.trim();
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return "unknown";
}

/** Only same-site relative paths; anything else becomes "/". */
export function safeNextPath(raw: string | null | undefined): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return "/";
  }
  if (raw.startsWith("/gate")) return "/";
  return raw;
}

/** Constant-time `Authorization: Bearer <expected>` check. */
export function verifyBearer(headers: Headers, expected: string | undefined): boolean {
  const h = headers.get("authorization");
  if (!expected || !h?.startsWith("Bearer ")) return false;
  const got = new TextEncoder().encode(h.slice(7).trim());
  const want = new TextEncoder().encode(expected);
  if (got.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i++) diff |= (got[i] as number) ^ (want[i] as number);
  return diff === 0;
}
