import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomBytes } from "node:crypto";

export const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/;

export async function exists(path: string): Promise<boolean> {
  try { await stat(path); return true; } catch { return false; }
}

/** Copy templates/scaffold -> sites/<slug>, replacing the __SLUG__ placeholder. */
export async function copyScaffold(templateDir: string, targetDir: string, slug: string): Promise<void> {
  if (!SLUG_RE.test(slug)) throw new Error(`Invalid slug: ${slug}`);
  if (await exists(targetDir)) throw new Error(`${targetDir} already exists`);
  await mkdir(targetDir, { recursive: true });
  await cp(templateDir, targetDir, {
    recursive: true,
    filter: (src) => !/(^|\/)(node_modules|\.next)(\/|$)/.test(src),
  });
  await replaceInTree(targetDir, "__SLUG__", slug);
}

async function replaceInTree(dir: string, from: string, to: string): Promise<void> {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) await replaceInTree(p, from, to);
    else {
      const text = await readFile(p, "utf8");
      if (text.includes(from)) await writeFile(p, text.replaceAll(from, to));
    }
  }
}

export interface SiteEnv {
  SITE_SLUG: string;
  SITE_SESSION_SECRET: string;
  SITE_API_TOKEN: string;
  SITE_REVALIDATE_TOKEN: string;
  CONTROL_PLANE_URL: string;
  [key: string]: string;
}

export const newSessionSecret = (): string => randomBytes(36).toString("base64url");

export async function writeEnvFile(path: string, env: SiteEnv): Promise<void> {
  const body = Object.entries(env).map(([k, v]) => `${k}=${v}`).join("\n") + "\n";
  await writeFile(path, body, { mode: 0o600 });
}

export async function removeDir(path: string): Promise<void> {
  await rm(path, { recursive: true, force: true });
}
