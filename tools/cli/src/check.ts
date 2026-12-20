import { spawn, type ChildProcess } from "node:child_process";
import { readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";
import type { PageMeasure, ViewportMeasure } from "./rules";

/** Runs inside the page. Plain JS on purpose: a transpiled function would carry helpers the page does not have. */
const MEASURE_SCRIPT = `(() => {
  const NEXT = "#naslednji-koraki";
  const nextBlock = document.querySelector(NEXT);
  const skip = (el) => el.closest(NEXT) || el.closest("nextjs-portal") || el.closest("[aria-hidden='true']") || el.closest("[data-decorative]");
  const sections = [...document.querySelectorAll("main [data-section]")].map((el) => ({
    id: el.getAttribute("data-section") || el.id || el.tagName.toLowerCase(),
    height: el.getBoundingClientRect().height,
    tall: (el.getAttribute("data-tall") || "").trim() || null,
    media: [...el.querySelectorAll("img, svg, canvas, video")].filter((e) => { const r = e.getBoundingClientRect(); return r.width >= 64 && r.height >= 64; }).length,
    controls: el.querySelectorAll("button, details, input[type=range], [role=slider], [role=tab]").length,
    surfaces: [...el.querySelectorAll("*")].filter((e) => {
      const r = e.getBoundingClientRect();
      if (r.width * r.height < 3000) return false;
      const c = getComputedStyle(e);
      return c.backgroundColor !== "rgba(0, 0, 0, 0)" || c.backgroundImage !== "none" || c.boxShadow !== "none"
        || ["Top", "Right", "Bottom", "Left"].every((k) => parseFloat(c["border" + k + "Width"]) > 0 && c["border" + k + "Style"] !== "none");
    }).length,
  }));
  const header = document.querySelector("header");
  const texts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    const t = (n.textContent || "").trim();
    if (!el || !t || !/\\p{L}|\\d/u.test(t) || skip(el)) continue;
    if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(el.tagName)) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const heading = el.closest("h1,h2,h3,h4,h5,h6");
    texts.push({ tag: (heading ? heading.tagName : el.tagName).toLowerCase(), px: parseFloat(cs.fontSize), text: t });
  }
  const nextH = nextBlock ? nextBlock.getBoundingClientRect().height : 0;
  return {
    sections, texts,
    pageHeight: document.documentElement.scrollHeight - nextH,
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    h1Count: document.querySelectorAll("h1").length,
    headerLinks: document.querySelectorAll("header a").length,
    headerImage: !!header && [...header.querySelectorAll("img")].some((i) => i.getBoundingClientRect().width > 16),
    wordmarkReason: (header && (header.getAttribute("data-wordmark") || "").trim()) || null,
    formControls: [...document.querySelectorAll("form, input, textarea, select")].filter((e) => !e.closest(NEXT) && !e.closest("nextjs-portal")).map((e) => e.tagName.toLowerCase()),
    imagesWithoutAlt: [...document.images].filter((i) => !i.closest(NEXT) && !i.hasAttribute("alt")).length,
    robotsMeta: (document.querySelector('meta[name="robots"]') || {}).content || null,
    visibleText: [...document.querySelectorAll("main, header, footer")].map((e) => e.innerText).join("\\n"),
  };
})()`;

const VIEWPORTS = [
  { name: "desktop", width: 1920, height: 1080 },
  { name: "laptop", width: 1280, height: 720 },
  { name: "mobile", width: 390, height: 844 },
] as const;

export function chromePath(): string {
  const fromEnv = process.env["CHROME_PATH"];
  if (fromEnv) return fromEnv;
  const root = join(homedir(), ".cache/ms-playwright");
  const dir = readdirSync(root).filter((d) => d.startsWith("chromium-")).sort().at(-1);
  if (!dir) throw new Error(`No Chromium in ${root}; run \`npx playwright-core install chromium\` or set CHROME_PATH.`);
  return join(root, dir, "chrome-linux64/chrome");
}

interface InPage extends Omit<ViewportMeasure, "name" | "width" | "height"> {
  h1Count: number; headerLinks: number; headerImage: boolean; wordmarkReason: string | null; formControls: string[]; imagesWithoutAlt: number;
  robotsMeta: string | null; visibleText: string;
}

export async function measure(url: string): Promise<PageMeasure> {
  const origin = new URL(url).origin;
  const browser = await chromium.launch({ executablePath: chromePath(), args: ["--no-sandbox"] });
  try {
    const external: string[] = [];
    const viewports: ViewportMeasure[] = [];
    let first: InPage | null = null;
    let robotsHeader: string | null = null;
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      page.on("request", (r) => {
        const u = r.url();
        if (!u.startsWith("data:") && !u.startsWith("blob:") && new URL(u).origin !== origin) external.push(new URL(u).origin);
      });
      const res = await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
      if (!res || !res.ok()) throw new Error(`${url} answered ${res?.status() ?? "nothing"}`);
      if (!robotsHeader) robotsHeader = (await res.allHeaders())["x-robots-tag"] ?? null;
      await page.evaluate("document.fonts.ready");
      const m = (await page.evaluate(MEASURE_SCRIPT)) as InPage;
      first ??= m;
      viewports.push({ name: vp.name, width: vp.width, height: vp.height, pageHeight: m.pageHeight, sections: m.sections, texts: m.texts, overflowX: m.overflowX });
      await context.close();
    }
    if (!first) throw new Error("No viewport measured");
    return {
      robotsMeta: first.robotsMeta, robotsHeader, formControls: first.formControls, headerLinks: first.headerLinks, headerImage: first.headerImage, wordmarkReason: first.wordmarkReason, h1Count: first.h1Count,
      externalRequests: external, visibleText: first.visibleText, imagesWithoutAlt: first.imagesWithoutAlt, viewports,
    };
  } finally {
    await browser.close();
  }
}

/** Starts `next dev` for one site (bypass on) and returns its URL plus a stop function. Kills only its own process group. */
export async function startDev(siteDir: string, port: number): Promise<{ url: string; stop: () => void }> {
  const child: ChildProcess = spawn("pnpm", ["exec", "next", "dev", "-p", String(port)], {
    cwd: siteDir, detached: true, stdio: "ignore", env: { ...process.env, SITE_DEV_BYPASS: "1" },
  });
  const stop = () => { if (child.pid) { try { process.kill(-child.pid, "SIGTERM"); } catch (e) { if ((e as NodeJS.ErrnoException).code !== "ESRCH") throw e; } } };
  const url = `http://localhost:${port}/`;
  const deadline = Date.now() + 120_000;
  while (Date.now() < deadline) {
    try { const r = await fetch(url); if (r.ok) return { url, stop }; } catch { /* not up yet: keep polling until the deadline */ }
    await new Promise((r) => setTimeout(r, 1000));
  }
  stop();
  throw new Error(`next dev did not answer on ${url} within 120 s`);
}
