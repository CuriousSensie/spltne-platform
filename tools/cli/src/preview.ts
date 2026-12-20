import { mkdir, rm } from "node:fs/promises";
import { createServer } from "node:net";
import { join } from "node:path";
import { chromium } from "playwright-core";
import { chromePath } from "./check";

const SHOT_VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
] as const;

/** One full-page image for rhythm plus screen-sized tiles, which stay legible when a model views them. */
export async function shots(url: string, outDir: string): Promise<string[]> {
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: chromePath(), args: ["--no-sandbox"] });
  try {
    const files: string[] = [];
    for (const vp of SHOT_VIEWPORTS) {
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      const res = await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
      if (!res || !res.ok()) throw new Error(`${url} answered ${res?.status() ?? "nothing"}`);
      // Scroll once so lazy images and scroll reveals have fired.
      await page.evaluate(`(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 300) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 100)); }
        scrollTo(0, 0);
      })()`);
      await page.waitForTimeout(1000);
      await page.addStyleTag({ content: "nextjs-portal, #naslednji-koraki { display: none !important }" });
      const total = (await page.evaluate("document.documentElement.scrollHeight")) as number;
      const full = join(outDir, `${vp.name}-full.png`);
      await page.screenshot({ path: full, fullPage: true });
      files.push(full);
      for (let y = 0, i = 1; y < total; y += vp.height, i++) {
        const tile = join(outDir, `${vp.name}-${String(i).padStart(2, "0")}.png`);
        await page.screenshot({ path: tile, fullPage: true, clip: { x: 0, y, width: vp.width, height: Math.min(vp.height, total - y) } });
        files.push(tile);
      }
      await page.close();
    }
    return files;
  } finally {
    await browser.close();
  }
}

export interface DoctorResult { name: string; ok: boolean; detail: string }

const message = (e: unknown): string => (e instanceof Error ? (e.message.split("\n")[0] ?? e.message) : String(e));

async function probe(name: string, run: () => Promise<string>): Promise<DoctorResult> {
  try {
    return { name, ok: true, detail: await run() };
  } catch (e) {
    return { name, ok: false, detail: message(e) };
  }
}

/** Can this shell do what a build needs? A sandbox without network access fails all three. */
export async function doctor(clientUrl?: string): Promise<DoctorResult[]> {
  const results = [
    await probe("local port", () => new Promise((resolve, reject) => {
      const server = createServer();
      server.once("error", reject);
      server.listen(0, "127.0.0.1", () => server.close(() => resolve("can start a dev server")));
    })),
    await probe("chromium", async () => {
      const browser = await chromium.launch({ executablePath: chromePath(), args: ["--no-sandbox"] });
      await browser.close();
      return "can take screenshots";
    }),
  ];
  if (clientUrl) {
    results.push(await probe("client site", async () => {
      const res = await fetch(clientUrl, { signal: AbortSignal.timeout(20_000) });
      return `${clientUrl} answered ${res.status}`;
    }));
  }
  return results;
}
