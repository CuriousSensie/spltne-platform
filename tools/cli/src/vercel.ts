/**
 * Vercel REST calls for provisioning a project per site.
 * NOTE: written against the public REST docs; not exercised against a live
 * team in CI. Run `new-site --vercel` once manually and check the project.
 */
export interface VercelConfig {
  token: string;
  teamId?: string;
  /** "owner/repo" of the platform monorepo, so pushes deploy the site. */
  gitRepo?: string;
}

export function vercelConfig(env = process.env): VercelConfig {
  if (!env.VC_TOKEN) throw new Error("VC_TOKEN is not set");
  return { token: env.VC_TOKEN, teamId: env.VC_TEAM_ID, gitRepo: env.VC_GIT_REPO };
}

async function call<T>(cfg: VercelConfig, method: string, path: string, body?: unknown, fetchImpl: typeof fetch = fetch): Promise<T> {
  const sep = path.includes("?") ? "&" : "?";
  const url = `https://api.vercel.com${path}${cfg.teamId ? `${sep}teamId=${encodeURIComponent(cfg.teamId)}` : ""}`;
  const res = await fetchImpl(url, {
    method,
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Vercel ${method} ${path} -> HTTP ${res.status}: ${text.slice(0, 300)}`);
  return (text ? JSON.parse(text) : null) as T;
}

export async function createProject(cfg: VercelConfig, slug: string, fetchImpl?: typeof fetch): Promise<{ id: string }> {
  const project = await call<{ id: string }>(cfg, "POST", "/v11/projects", {
    name: `spletne-${slug}`,
    framework: "nextjs",
    rootDirectory: `sites/${slug}`,
    ...(cfg.gitRepo ? { gitRepository: { type: "github", repo: cfg.gitRepo } } : {}),
  }, fetchImpl);
  // The create endpoint rejects this field (HTTP 400), so it is set on the project afterwards.
  // Needed so the build can read packages/guard and packages/content outside the site's root directory.
  await call(cfg, "PATCH", `/v9/projects/${encodeURIComponent(project.id)}`, { sourceFilesOutsideRootDirectory: true }, fetchImpl);
  return project;
}

export async function setEnv(cfg: VercelConfig, projectId: string, vars: Record<string, string>, fetchImpl?: typeof fetch): Promise<void> {
  await call(cfg, "POST", `/v10/projects/${encodeURIComponent(projectId)}/env?upsert=true`,
    Object.entries(vars).map(([key, value]) => ({
      key, value, type: "sensitive", target: ["production", "preview"],
    })), fetchImpl);
}

export async function addDomain(cfg: VercelConfig, projectId: string, host: string, fetchImpl?: typeof fetch): Promise<void> {
  await call(cfg, "POST", `/v10/projects/${encodeURIComponent(projectId)}/domains`, { name: host }, fetchImpl);
}
