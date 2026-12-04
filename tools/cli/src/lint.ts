import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { findHardcodedStrings } from "@spletne/content";

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (p.endsWith(".tsx")) out.push(p);
  }
  return out;
}

export interface LintReport { file: string; line: number; text: string; kind: string }

export async function lintSite(siteDir: string): Promise<LintReport[]> {
  const reports: LintReport[] = [];
  for (const file of await walk(join(siteDir, "src"))) {
    const source = await readFile(file, "utf8");
    for (const v of findHardcodedStrings(source, file)) {
      reports.push({ file: relative(siteDir, file), line: v.line, text: v.text, kind: v.kind });
    }
  }
  // Every preview must tell us when the client opens it: `visits` on the guard in src/proxy.ts.
  const proxyFile = join(siteDir, "src", "proxy.ts");
  const proxySource = await readFile(proxyFile, "utf8").catch(() => null);
  if (proxySource !== null && !/\bvisits\s*:/.test(proxySource)) {
    reports.push({ file: "src/proxy.ts", line: 1, text: "visits: { baseUrl, slug, token }", kind: "missing visit tracking (pass `visits` to createGuard)" });
  }
  return reports;
}
