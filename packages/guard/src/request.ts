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

/**
 * A real page load by a person: a top-level GET navigation for HTML. Link prefetch and prerender, Next.js router
 * prefetch and RSC fetches, HEAD requests and asset requests do not count.
 */
export function isDocumentView(method: string, headers: Headers): boolean {
  if (method !== "GET") return false;
  if (!(headers.get("accept") ?? "").includes("text/html")) return false;
  const dest = headers.get("sec-fetch-dest");
  if (dest && dest !== "document") return false;
  const purpose = `${headers.get("sec-purpose") ?? ""} ${headers.get("purpose") ?? ""}`.toLowerCase();
  if (purpose.includes("prefetch") || purpose.includes("prerender")) return false;
  if (headers.has("rsc") || headers.has("next-router-prefetch")) return false;
  return true;
}

/** Country and city from the hosting platform's geo headers (Vercel sends the city URL-encoded). */
export function getGeo(headers: Headers): { country: string; city: string } {
  let city = headers.get("x-vercel-ip-city") ?? "";
  try {
    city = decodeURIComponent(city);
  } catch {
    // keep the raw value
  }
  return { country: headers.get("x-vercel-ip-country") ?? "", city };
}
