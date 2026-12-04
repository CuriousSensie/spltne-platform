import { mkdtemp, readFile, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { api, apiConfig } from "./api";
import { lintSite } from "./lint";
import { SLUG_RE, copyScaffold } from "./scaffold";

describe("scaffold", () => {
  it("copies the template, replaces __SLUG__, refuses existing dirs and bad slugs", async () => {
    const tmp = await mkdtemp(join(tmpdir(), "spl-cli-"));
    const tpl = join(tmp, "tpl");
    await mkdir(join(tpl, "src"), { recursive: true });
    await writeFile(join(tpl, "package.json"), '{"name":"@spletne-site/__SLUG__"}');
    await writeFile(join(tpl, "src", "a.ts"), "export const slug = '__SLUG__';");
    const target = join(tmp, "sites", "acme");
    await copyScaffold(tpl, target, "acme");
    expect(await readFile(join(target, "package.json"), "utf8")).toContain("@spletne-site/acme");
    expect(await readFile(join(target, "src", "a.ts"), "utf8")).toContain("'acme'");
    await expect(copyScaffold(tpl, target, "acme")).rejects.toThrow(/already exists/);
    await expect(copyScaffold(tpl, join(tmp, "x"), "../evil")).rejects.toThrow(/Invalid slug/);
    expect(["a", "kavarna-cebelica", "a1"].every((s) => SLUG_RE.test(s))).toBe(true);
    expect(["-a", "a-", "A", "a_b", "a/b", ""].some((s) => SLUG_RE.test(s))).toBe(false);
  });
});

describe("lintSite", () => {
  it("reports hard-coded strings with file and line", async () => {
    const dir = await mkdtemp(join(tmpdir(), "spl-lint-"));
    await mkdir(join(dir, "src"), { recursive: true });
    await writeFile(join(dir, "src", "p.tsx"), "export const P = () => <p>Hello there</p>;\n");
    await writeFile(join(dir, "src", "ok.tsx"), "export const O = ({ t }: { t: string }) => <p>{t}</p>;\n");
    const reports = await lintSite(dir);
    expect(reports).toHaveLength(1);
    expect(reports[0]).toMatchObject({ file: "src/p.tsx", line: 1, text: "Hello there" });
  });
});

describe("lintSite visit tracking", () => {
  it("requires `visits` on the guard in src/proxy.ts", async () => {
    const dir = await mkdtemp(join(tmpdir(), "spl-lint-"));
    await mkdir(join(dir, "src"), { recursive: true });
    await writeFile(join(dir, "src", "proxy.ts"), "createGuard({ secret });\n");
    expect(await lintSite(dir)).toMatchObject([{ file: "src/proxy.ts", kind: expect.stringContaining("visit tracking") }]);
    await writeFile(join(dir, "src", "proxy.ts"), "createGuard({ secret, visits: { baseUrl, slug, token } });\n");
    expect(await lintSite(dir)).toHaveLength(0);
  });
});

describe("api", () => {
  it("requires a key, sends bearer auth, and surfaces server errors", async () => {
    expect(() => apiConfig({})).toThrow(/ADMIN_API_KEY/);
    const cfg = apiConfig({ ADMIN_API_KEY: "k", ADMIN_URL: "http://x/" });
    expect(cfg.baseUrl).toBe("http://x");
    const ok = vi.fn(async () => Response.json({ ok: 1 }));
    expect(await api(cfg, "GET", "/p", undefined, ok as unknown as typeof fetch)).toEqual({ ok: 1 });
    expect(((ok.mock.calls[0] as unknown as [string, RequestInit])[1].headers as Record<string, string>).Authorization).toBe("Bearer k");
    const bad = vi.fn(async () => Response.json({ error: "reserved" }, { status: 400 }));
    await expect(api(cfg, "POST", "/p", {}, bad as unknown as typeof fetch)).rejects.toThrow(/HTTP 400: reserved/);
  });
});
