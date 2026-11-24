export interface ContentClientOptions {
  /** e.g. https://app.spletne.com */
  baseUrl: string;
  slug: string;
  /** Per-site bearer token (env), scoped to reading this site's content. */
  token: string;
  fetchImpl?: typeof fetch;
  /** Next.js fetch cache options, so `revalidateTag(slug)` can drop the cached copy. */
  next?: { tags?: string[]; revalidate?: number };
}

/** Fetch the published content values for a site from the control plane. */
export async function fetchPublishedContent(opts: ContentClientOptions): Promise<unknown> {
  const doFetch = opts.fetchImpl ?? fetch;
  const url = `${opts.baseUrl.replace(/\/$/, "")}/api/sites/${encodeURIComponent(opts.slug)}/content`;
  const res = await doFetch(url, {
    headers: { Authorization: `Bearer ${opts.token}`, Accept: "application/json" },
    ...(opts.next ? { next: opts.next } : {}),
  } as RequestInit);
  if (res.status === 404) return null; // nothing published yet: use defaults
  if (!res.ok) {
    throw new Error(`Content fetch failed for ${opts.slug}: HTTP ${res.status}`);
  }
  const body = (await res.json()) as { values?: unknown };
  return body.values ?? null;
}
