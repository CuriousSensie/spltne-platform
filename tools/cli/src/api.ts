export interface ApiConfig {
  baseUrl: string;
  adminKey: string;
}

export function apiConfig(env = process.env): ApiConfig {
  const adminKey = env.ADMIN_API_KEY;
  if (!adminKey) throw new Error("ADMIN_API_KEY is not set");
  return { baseUrl: (env.ADMIN_URL ?? "https://app.spletne.com").replace(/\/$/, ""), adminKey };
}

export async function api<T>(
  cfg: ApiConfig,
  method: string,
  path: string,
  body?: unknown,
  fetchImpl: typeof fetch = fetch,
): Promise<T> {
  const res = await fetchImpl(`${cfg.baseUrl}${path}`, {
    method,
    headers: { Authorization: `Bearer ${cfg.adminKey}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let data: unknown = null;
  try { data = text ? JSON.parse(text) : null; } catch { /* non-JSON error page */ }
  if (!res.ok) {
    const detail = (data as { error?: string } | null)?.error ?? text.slice(0, 200);
    throw new Error(`${method} ${path} -> HTTP ${res.status}: ${detail}`);
  }
  return data as T;
}
