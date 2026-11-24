import { createHmac } from "node:crypto";

/** Per-site token derived from a master secret; nothing to store per site. */
export function revalidateToken(master: string, slug: string): string {
  return createHmac("sha256", master).update(`revalidate:${slug}`).digest("base64url");
}

/**
 * Ask a live site to drop its cached copy so a publish shows immediately.
 * Best effort: on failure the site's own 5-minute revalidate still picks it up.
 */
export async function notifySite(
  host: string,
  slug: string,
  opts: { master: string; scheme?: string; fetchImpl?: typeof fetch },
): Promise<{ ok: boolean; error?: string }> {
  const doFetch = opts.fetchImpl ?? fetch;
  try {
    const res = await doFetch(`${opts.scheme ?? "https"}://${host}/api/revalidate`, {
      method: "POST",
      headers: { Authorization: `Bearer ${revalidateToken(opts.master, slug)}` },
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? { ok: true } : { ok: false, error: `HTTP ${res.status}` };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "unknown" };
  }
}
