export interface StatusCheckOptions {
  /** e.g. https://app.spletne.com */
  baseUrl: string;
  slug: string;
  /** The site's own bearer token (server only). */
  token: string;
  /** How long an answer is trusted, so a page load does not call the control plane for every asset. Default 15 s. */
  ttlMs?: number;
  fetchImpl?: typeof fetch;
  now?: () => number;
}

/**
 * A `checkSession` for `createGuard`: asks the control plane whether the preview is still live, so a session ends within
 * `ttlMs` of the site being revoked (the client pressed Delete, or we disabled it), not only when its cookie expires.
 *
 * - The control plane answers "not live" or "not found" -> the session is refused.
 * - The control plane cannot be reached -> the session is kept (and the failure logged): a hiccup of ours must not lock
 *   every client out of their preview. The last known answer is used meanwhile.
 */
export function createStatusCheck(options: StatusCheckOptions): () => Promise<boolean> {
  const ttl = options.ttlMs ?? 15_000;
  const now = options.now ?? Date.now;
  const doFetch = options.fetchImpl ?? fetch;
  const url = `${options.baseUrl.replace(/\/$/, "")}/api/sites/${encodeURIComponent(options.slug)}/status`;
  let cached: { live: boolean; at: number } | null = null;

  return async () => {
    if (cached && now() - cached.at < ttl) return cached.live;
    try {
      const res = await doFetch(url, {
        headers: { Authorization: `Bearer ${options.token}`, Accept: "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3000),
      });
      if (res.status === 404 || res.status === 401) {
        cached = { live: false, at: now() };
        return false;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body = (await res.json()) as { status?: string };
      // "draft" sites can log in too; only an ended site (expired / deleted) loses its sessions.
      cached = { live: body.status === "live" || body.status === "draft", at: now() };
      return cached.live;
    } catch (error) {
      console.error("[guard] could not check the preview status; keeping the session", error);
      return cached?.live ?? true;
    }
  };
}
