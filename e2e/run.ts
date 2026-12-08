/**
 * End-to-end check of the whole platform on localhost:
 * admin app (in-memory store) + CLI-generated site + gate + publish flow.
 * Run: pnpm e2e
 */
import { spawn, type ChildProcess } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { request as httpRequest } from "node:http";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright-core";
import { MongoClient } from "mongodb";

const ROOT = resolve(import.meta.dirname, "..");
const ADMIN_PORT = Number(process.env.E2E_ADMIN_PORT ?? 43100);
const SITE_PORT = Number(process.env.E2E_SITE_PORT ?? 43300);
const MARKETING_PORT = Number(process.env.E2E_MARKETING_PORT ?? 43400);
const MARKETING_DIR = resolve(import.meta.dirname, "../../site");
const SLUG = "e2edemo";
const SITE_HOST = `${SLUG}.localhost:${SITE_PORT}`;
const ADMIN_URL = `http://localhost:${ADMIN_PORT}`;

let failures = 0;
let mongoUri: string | undefined;
let throwawayDb = "";
const results: string[] = [];
function check(name: string, ok: boolean, detail = ""): void {
  results.push(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : `  -> ${detail}`}`);
  if (!ok) failures++;
}

function parseEnv(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) out[m[1] as string] = (m[2] as string).replace(/^["']|["']$/g, "");
  }
  return out;
}

const children: ChildProcess[] = [];
function run(cmd: string, args: string[], cwd: string, env: Record<string, string>, label: string): ChildProcess {
  const p = spawn(cmd, args, { cwd, env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "pipe"] });
  p.stdout?.on("data", (d: Buffer) => process.env.E2E_VERBOSE && process.stdout.write(`[${label}] ${d}`));
  p.stderr?.on("data", (d: Buffer) => process.env.E2E_VERBOSE && process.stderr.write(`[${label}] ${d}`));
  children.push(p);
  return p;
}

function runToEnd(cmd: string, args: string[], cwd: string, env: Record<string, string>): Promise<{ code: number; out: string }> {
  return new Promise((res) => {
    const p = spawn(cmd, args, { cwd, env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    p.stdout?.on("data", (d: Buffer) => (out += d));
    p.stderr?.on("data", (d: Buffer) => (out += d));
    p.on("close", (code) => res({ code: code ?? 1, out }));
  });
}

/** HTTP with an explicit Host header and no redirect following. */
function http(method: string, port: number, path: string, opts: { host?: string; headers?: Record<string, string>; body?: string } = {}):
  Promise<{ status: number; headers: Record<string, string | string[] | undefined>; body: string }> {
  return new Promise((resolveP, reject) => {
    const req = httpRequest({ host: "127.0.0.1", port, path, method, headers: { ...(opts.host ? { Host: opts.host } : {}), ...opts.headers } }, (res) => {
      let body = "";
      res.on("data", (c: Buffer) => (body += c));
      res.on("end", () => resolveP({ status: res.statusCode ?? 0, headers: res.headers, body }));
    });
    req.on("error", reject);
    if (opts.body) req.write(opts.body);
    req.end();
  });
}

async function waitFor(port: number, path = "/", host?: string, timeoutMs = 90_000): Promise<void> {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try { await http("GET", port, path, { host }); return; } catch { await new Promise((r) => setTimeout(r, 500)); }
  }
  throw new Error(`port ${port} did not come up`);
}

const form = (o: Record<string, string>) => new URLSearchParams(o).toString();
const FORM = { "Content-Type": "application/x-www-form-urlencoded" };

async function assertPortFree(port: number): Promise<void> {
  const busy = await new Promise<boolean>((res) => {
    const req = httpRequest({ host: "127.0.0.1", port, path: "/", method: "HEAD", timeout: 1500 }, () => res(true));
    req.on("error", () => res(false));
    req.on("timeout", () => { req.destroy(); res(true); });
    req.end();
  });
  if (busy) throw new Error(`Port ${port} is already in use by another process; set E2E_ADMIN_PORT/E2E_SITE_PORT`);
}

async function main(): Promise<void> {
  await assertPortFree(ADMIN_PORT);
  await assertPortFree(SITE_PORT);
  await assertPortFree(MARKETING_PORT);
  const adminEnv = parseEnv(join(ROOT, "apps/admin/.env.local"));
  // Default: in-memory store, never touches Atlas. E2E_MONGO=1: real Atlas, in a throwaway database that is dropped at the end.
  if (!process.env.E2E_MONGO) delete adminEnv.MONGO_URI;
  else { mongoUri = adminEnv.MONGO_URI; throwawayDb = `spl_e2e_${Date.now().toString(36)}`; }
  const env = {
    ...adminEnv, ...(process.env.E2E_MONGO ? { MONGO_DB: throwawayDb } : { STORE: "memory", ALLOW_MEMORY_STORE: "1" }), ADMIN_INSECURE_COOKIES: "1", NOTIFY_EMAIL: "" /* never mail a real inbox from a test run */, ROOT_DOMAIN: `localhost:${SITE_PORT}`, PREVIEW_SCHEME: "http",
  };
  const adminKey = adminEnv.ADMIN_API_KEY as string;
  const cli = (args: string[], extra: Record<string, string> = {}) =>
    runToEnd("pnpm", ["--filter", "@spletne/cli", "exec", "tsx", "src/index.ts", ...args], ROOT, { ADMIN_URL, ADMIN_API_KEY: adminKey, ...extra });

  if (existsSync(join(ROOT, "sites", SLUG))) rmSync(join(ROOT, "sites", SLUG), { recursive: true });

  // 1. admin app (always built fresh so the run never tests a stale build)
  const adminBuild = await runToEnd("pnpm", ["exec", "next", "build"], join(ROOT, "apps/admin"), env);
  check("admin builds", adminBuild.code === 0, adminBuild.out.slice(-600));
  if (adminBuild.code !== 0) throw new Error("admin build failed");
  run("pnpm", ["exec", "next", "start", "-p", String(ADMIN_PORT)], join(ROOT, "apps/admin"), env, "admin");
  await waitFor(ADMIN_PORT, "/login");
  check("admin app starts", true);

  // 2. bootstrap partner login through the API
  const adminRes = await fetch(`${ADMIN_URL}/api/admin/admins`, { method: "POST", headers: { Authorization: `Bearer ${adminKey}`, "content-type": "application/json" }, body: JSON.stringify({ email: "partner@spletne.com" }) });
  const partner = (await adminRes.json()) as { password: string };
  check("create-admin API", adminRes.status === 201 && Boolean(partner.password));
  const noKey = await fetch(`${ADMIN_URL}/api/admin/admins`, { method: "POST", body: "{}" });
  check("create-admin rejects missing key", noKey.status === 401);

  // 3. generate a site with the CLI
  const created = await cli(["new-site", SLUG, "--name", "E2E Demo d.o.o.", "--email", "owner@demo.si", "--show-secrets"]);
  check("cli new-site", created.code === 0, created.out);
  const password = created.out.match(/password: (\S+)/)?.[1] ?? "";
  check("cli prints the one-time password with --show-secrets (it is also the spletne.com code)", /^[A-Z0-9]{6}$/.test(password) && !created.out.includes("code:"), created.out);
  const siteDir = join(ROOT, "sites", SLUG);
  const siteEnv = parseEnv(join(siteDir, ".env.local"));
  check("site .env.local has all secrets", ["SITE_SESSION_SECRET", "SITE_API_TOKEN", "SITE_REVALIDATE_TOKEN"].every((k) => (siteEnv[k] ?? "").length >= 32));
  const dup = await cli(["new-site", SLUG, "--name", "x", "--email", "o@d.si"]);
  check("cli refuses to overwrite an existing site", dup.code !== 0 && existsSync(siteDir));
  const reserved = await cli(["new-site", "www", "--name", "x", "--email", "o@d.si"]);
  check("cli rejects reserved slug and leaves no folder", reserved.code !== 0 && !existsSync(join(ROOT, "sites", "www")), reserved.out);

  // 4. lint
  check("lint passes on the scaffold", (await cli(["lint", SLUG])).code === 0);
  const bad = join(siteDir, "src/app/bad.tsx");
  writeFileSync(bad, `export default function Bad() { return <p>Hardcoded text</p>; }\n`);
  check("lint fails on hard-coded text", (await cli(["lint", SLUG])).code !== 0);
  rmSync(bad);

  // 5. build + start the site
  const inst = await runToEnd("pnpm", ["install"], ROOT, {});
  check("pnpm install links the new site", inst.code === 0, inst.out.slice(-400));
  const siteRuntimeEnv = { ...siteEnv, SITE_INSECURE_COOKIES: "1", NODE_ENV: "production" };
  const build = await runToEnd("pnpm", ["exec", "next", "build"], siteDir, siteRuntimeEnv);
  check("site builds", build.code === 0, build.out.slice(-800));
  if (build.code !== 0) throw new Error("site build failed");
  run("pnpm", ["exec", "next", "start", "-p", String(SITE_PORT)], siteDir, siteRuntimeEnv, "site");
  await waitFor(SITE_PORT, "/robots.txt", SITE_HOST);

  // 6. gate: nothing before login
  const page = await http("GET", SITE_PORT, "/", { host: SITE_HOST, headers: { Accept: "text/html" } });
  check("unauthenticated page redirects to /gate", page.status === 303 && String(page.headers.location).includes("/gate"), `${page.status}`);
  check("redirect leaks no site content", !page.body.includes("Dobrodošli"));
  const chunk = await http("GET", SITE_PORT, "/_next/static/chunks/main.js", { host: SITE_HOST, headers: { Accept: "*/*" } });
  check("unauthenticated _next/static is 401", chunk.status === 401, `${chunk.status}`);
  const action = await http("POST", SITE_PORT, "/", { host: SITE_HOST, headers: { Accept: "text/x-component", "Next-Action": "x" } });
  check("unauthenticated server action is 401", action.status === 401, `${action.status}`);
  const robots = await http("GET", SITE_PORT, "/robots.txt", { host: SITE_HOST });
  check("robots.txt denies GPTBot and ClaudeBot", robots.body.includes("GPTBot") && robots.body.includes("ClaudeBot") && robots.body.includes("Disallow: /"));
  const gate = await http("GET", SITE_PORT, "/gate", { host: SITE_HOST });
  check("gate page is script-free, noindex, strict CSP", gate.status === 200 && !gate.body.includes("<script") && String(gate.headers["x-robots-tag"]).includes("noindex") && String(gate.headers["content-security-policy"]).includes("default-src 'none'"));
  const gptbot = await http("GET", SITE_PORT, "/", { host: SITE_HOST, headers: { Accept: "text/html", "User-Agent": "GPTBot/1.0" } });
  check("AI crawler UA gets no content", !gptbot.body.includes("Dobrodošli"));

  // 7. login: wrong, lockout, right
  const post = (pw: string, ip: string) => http("POST", SITE_PORT, "/gate", { host: SITE_HOST, headers: { ...FORM, Origin: `http://${SITE_HOST}`, "x-forwarded-for": ip }, body: form({ password: pw, next: "/" }) });
  const wrong = await post("wrong-password", "9.9.9.1");
  check("wrong password -> 401, no cookie", wrong.status === 401 && !wrong.headers["set-cookie"], `${wrong.status}`);
  for (let i = 0; i < 5; i++) await post("wrong-password", "9.9.9.2");
  const locked = await post(password, "9.9.9.2");
  check("5 failures lock the ip, even with the right password", locked.status === 429, `${locked.status}`);
  const ok = await post(password.toUpperCase(), "9.9.9.3");
  const cookie = String(([] as string[]).concat(ok.headers["set-cookie"] ?? [])[0] ?? "").split(";")[0] as string;
  check("right password (other ip, any case) -> 303 + cookie", ok.status === 303 && cookie.startsWith("spl_session="), `${ok.status}`);
  const authed = await http("GET", SITE_PORT, "/", { host: SITE_HOST, headers: { Accept: "text/html", Cookie: cookie } });
  check("session shows default content", authed.status === 200 && authed.body.includes("Dobrodošli pri "));
  check("authed response is no-store + noindex", String(authed.headers["cache-control"]).includes("no-store") && String(authed.headers["x-robots-tag"]).includes("noindex"));
  const otherHost = await http("GET", SITE_PORT, "/", { host: `other.localhost:${SITE_PORT}`, headers: { Accept: "text/html", Cookie: cookie } });
  check("cookie is useless on another host", otherHost.status === 303, `${otherHost.status}`);
  const revalNoAuth = await http("POST", SITE_PORT, "/api/revalidate", { host: SITE_HOST });
  check("/api/revalidate rejects without token", revalNoAuth.status === 401, `${revalNoAuth.status}`);

  // visit tracking: the beacon is answered by the proxy, only with a session and only same-origin
  const beaconBody = JSON.stringify({ activeSec: 42, maxScroll: 75, taps: { phone: 1, email: 0, cta: 0 } });
  const beaconAnon = await http("POST", SITE_PORT, "/__spl/t", { host: SITE_HOST, headers: { "Content-Type": "application/json" }, body: beaconBody });
  check("beacon without a session is refused", beaconAnon.status === 401, `${beaconAnon.status}`);
  const beaconCross = await http("POST", SITE_PORT, "/__spl/t", { host: SITE_HOST, headers: { Cookie: cookie, "Sec-Fetch-Site": "cross-site", "Content-Type": "application/json" }, body: beaconBody });
  check("cross-site beacon is refused", beaconCross.status === 403, `${beaconCross.status}`);
  const beaconOk = await http("POST", SITE_PORT, "/__spl/t", { host: SITE_HOST, headers: { Cookie: cookie, "Sec-Fetch-Site": "same-origin", "Content-Type": "application/json" }, body: beaconBody });
  check("beacon with a session -> 204", beaconOk.status === 204, `${beaconOk.status}`);

  // 8. preview code resolve (what spletne.com will call)
  const resolveRes = await fetch(`${ADMIN_URL}/api/preview-code/resolve`, { method: "POST", headers: { Authorization: `Bearer ${adminEnv.MARKETING_API_KEY}`, "content-type": "application/json" }, body: JSON.stringify({ code: password, ip: "8.8.8.8" }) });
  const resolved = (await resolveRes.json()) as { host?: string; ticket?: string };
  check("the password resolves to the site host and a one-time ticket", resolved.host === SITE_HOST && (resolved.ticket ?? "").length > 20);

  // 9. partner flow in a real browser
  const chromeDir = readdirSync(join(homedir(), ".cache/ms-playwright")).filter((d) => d.startsWith("chromium-")).sort().at(-1) as string;
  const browser = await chromium.launch({ executablePath: join(homedir(), ".cache/ms-playwright", chromeDir, "chrome-linux64/chrome"), args: ["--no-sandbox"] });
  try {
    const ctx = await browser.newContext();
    const p = await ctx.newPage();
    await p.goto(`${ADMIN_URL}/sites/${SLUG}`);
    check("admin pages redirect to /login when logged out", p.url().endsWith("/login"), p.url());
    await p.fill('input[name=email]', "partner@spletne.com");
    await p.fill('input[name=password]', "wrong");
    await p.click("button");
    await p.locator(".msg.err").waitFor({ timeout: 10_000 });
    check("admin login rejects a bad password", true);
    const events: string[] = [];
    p.on("response", async (r) => { const h = await r.allHeaders(); events.push(`${r.request().method()} ${r.url().replace(ADMIN_URL, "")} ${r.status()} set-cookie=${h["set-cookie"] ?? "none"} x-action-redirect=${h["x-action-redirect"] ?? "none"}`); });
    p.on("console", (m) => events.push(`console.${m.type()}: ${m.text().slice(0, 200)}`));
    p.on("pageerror", (e) => events.push(`pageerror: ${e.message.slice(0, 200)}`));
    check("login form keeps the email after a failed attempt", (await p.inputValue('input[name=email]')) === "partner@spletne.com");
    await p.fill('input[name=password]', partner.password);
    await p.click("button");
    try {
      await p.waitForURL(`${ADMIN_URL}/`, { timeout: 15_000 });
    } catch (error) {
      const cookies = (await ctx.cookies()).map((c) => `${c.name}(secure=${c.secure},httpOnly=${c.httpOnly})`);
      throw new Error(`admin login did not reach /: url=${p.url()} cookies=${cookies.join(",") || "none"} events=${events.join(" | ")} body=${(await p.locator("body").innerText()).slice(0, 300)}`, { cause: error });
    }
    check("admin login works; list shows the site", await p.getByText("E2E Demo d.o.o.").isVisible());

    await p.goto(`${ADMIN_URL}/sites/${SLUG}`);
    check("detail page shows the recorded client email", await p.getByText("owner@demo.si").first().isVisible());
    const secret = p.locator("[data-testid=current-password]");
    check("current password is hidden until asked", (await secret.count()) === 0 && (await p.locator(".secret.masked").count()) === 1);
    await p.getByRole("button", { name: "Show" }).click();
    await secret.waitFor({ timeout: 15_000 });
    check("admin can see the password issued at creation", (await secret.innerText()).trim() === password, await secret.innerText());
    await p.getByRole("button", { name: "Change password" }).click();
    await p.getByRole("button", { name: "Generate password" }).click();
    await p.locator(".access-rows .secret:not(.masked)").filter({ hasNotText: password }).waitFor({ timeout: 15_000 });
    const text = await p.locator(".access-rows").innerText();
    const newPw = (await secret.innerText()).trim();
    check("generate-password rotates, shows the new password and the recorded email, sends nothing", /^[A-Z0-9]{6}$/.test(newPw) && newPw !== password && text.includes("owner@demo.si") && !text.includes("Code"), text);
    const oldPw = await post(password, "9.9.9.4");
    check("old password dies after rotation", oldPw.status === 401, `${oldPw.status}`);

    const openSection = async (name: string) => p.locator(".ed-nav").getByRole("button", { name }).click();
    await p.goto(`${ADMIN_URL}/sites/${SLUG}/content`);
    await p.locator(".ed-nav").waitFor({ timeout: 10_000 });
    check("editor shows one section at a time (Subtitle hidden until Hero is opened)", (await p.getByLabel("Subtitle").count()) === 0);
    await openSection("Hero");
    const sub = p.getByLabel("Subtitle");
    await sub.waitFor({ timeout: 10_000 });
    check("editor renders fields from the synced schema", (await sub.inputValue()).startsWith("Tukaj je prostor"));
    await sub.fill("Novo besedilo, ki ga je uredil partner.");
    await openSection("Services");
    await p.getByRole("button", { name: /Service groups/ }).click();
    await p.getByRole("button", { name: "Add group" }).click();
    check("list items collapse into rows and a new one opens for editing", (await p.locator(".item .item-toggle").count()) === 2 && (await p.locator(".item[data-open=true]").count()) === 1);
    await p.getByRole("button", { name: "Publish" }).click();
    await p.locator(".msg").first().waitFor({ timeout: 20_000 });
    const msg = await p.locator(".msg").first().innerText();
    check("publish succeeds and live site is notified", msg.startsWith("Published. The live site is updated"), msg);

    // client opens the site in a browser, logs in with the new password
    const cp = await (await browser.newContext()).newPage();
    cp.on("requestfailed", (r) => console.log("REQFAILED", r.method(), r.url(), r.failure()?.errorText));
    cp.on("response", (r) => console.log("SITE-RESP", r.request().method(), r.url(), r.status(), r.headers()["location"] ?? ""));
    await cp.goto(`http://${SITE_HOST}/`);
    check("browser lands on the gate", cp.url().includes("/gate"), cp.url());
    await cp.fill('input[name=password]', newPw);
    await cp.click("button[type=submit]");
    await cp.waitForURL(`http://${SITE_HOST}/`, { timeout: 15_000 });
    check("partner's published text is live immediately", await cp.getByText("Novo besedilo, ki ga je uredil partner.").isVisible());

    // the shared "next steps" block under the footer: days left, delete and the order form go to the admin
    const ns = cp.locator("#naslednji-koraki");
    check("next-steps block is under the content with the days left", await ns.isVisible() && (await ns.innerText()).includes("še 6 dni"), await ns.innerText());
    const requestsUrl = `${ADMIN_URL}/api/sites/${SLUG}/requests`;
    const noAuth = await fetch(requestsUrl, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: "delete" }) });
    check("requests API refuses a call without a token", noAuth.status === 401, `${noAuth.status}`);
    const badTok = await fetch(requestsUrl, { method: "POST", headers: { Authorization: "Bearer nope", "content-type": "application/json" }, body: JSON.stringify({ kind: "delete" }) });
    check("requests API answers 404 for a wrong token", badTok.status === 404, `${badTok.status}`);
    const statusNoAuth = await fetch(`${ADMIN_URL}/api/sites/${SLUG}/status`);
    check("status API refuses a call without a token", statusNoAuth.status === 401, `${statusNoAuth.status}`);

    // A multipart order without a token is refused too.
    const noAuthOrder = await fetch(requestsUrl, { method: "POST", body: (() => { const f = new FormData(); f.set("kind", "reserve"); return f; })() });
    check("requests API refuses an order form without a token", noAuthOrder.status === 401, `${noAuthOrder.status}`);

    await ns.getByRole("button", { name: /Dokončajmo oblikovanje/ }).click();
    const resDialog = cp.locator("dialog[open]");
    await resDialog.waitFor({ timeout: 10_000 });
    check("order form prefills the client's email", (await resDialog.getByLabel("E-naslov").inputValue()) === "owner@demo.si", await resDialog.getByLabel("E-naslov").inputValue());
    await resDialog.getByRole("button", { name: "Pošlji in nadaljuj", exact: true }).click();
    check("order form asks for a name before sending", await resDialog.getByText("Vpišite ime.").isVisible());
    await resDialog.getByLabel("Ime in priimek").fill("Ana Novak");
    await resDialog.getByLabel(/Vaše želje/).fill("Prosim večji logotip.");
    // A real 1x1 PNG: the admin checks the file's first bytes against its type.
    const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");
    await resDialog.locator("input[type=file]").setInputFiles({ name: "logo.png", mimeType: "image/png", buffer: png });
    await resDialog.getByText("logo.png").waitFor({ timeout: 10_000 });
    check("order form lists the attached file", true);
    await resDialog.getByRole("button", { name: "Pošlji in nadaljuj", exact: true }).click();
    // Step 2 in the same dialog: "Potrditev naročila", prefilled; the terms box gates the button.
    await resDialog.getByRole("heading", { name: "Potrditev naročila" }).waitFor({ timeout: 20_000 });
    check("after the content, the same dialog asks to confirm the order (step 2)", true);
    check("order step 2 prefills the company and the email", (await resDialog.getByLabel("Naziv podjetja").inputValue()) === "E2E Demo d.o.o." && (await resDialog.getByLabel("E-naslov").inputValue()) === "owner@demo.si");
    const confirmBtn = resDialog.getByRole("button", { name: "Potrdi naročilo" });
    check("order button stays disabled until the terms are accepted", await confirmBtn.isDisabled());
    await resDialog.getByRole("checkbox", { name: /Storitev naročam/ }).check();
    await confirmBtn.click();
    await cp.locator("#naslednji-koraki").getByText("Vaše naročilo in vsebine smo prejeli").waitFor({ timeout: 20_000 });
    const formLink = await cp.locator("#naslednji-koraki").getByRole("link", { name: /Odpri obrazec/ }).getAttribute("href");
    check("order form confirms and links to the changes form with this preview filled in", Boolean(formLink?.includes(`site=${encodeURIComponent(SITE_HOST)}`) && formLink.includes("ref=preview")), String(formLink));

    await p.goto(`${ADMIN_URL}/`);
    check("admin dashboard lists the design content under Needs attention", await p.getByRole("heading", { name: "Needs attention" }).isVisible() && (await p.locator(".reqs .chip.req").allInnerTexts()).join(",") === "Design content", (await p.locator(".reqs").allInnerTexts()).join("|"));
    await p.goto(`${ADMIN_URL}/sites/${SLUG}`);
    const opensCard = p.locator("[aria-labelledby=visits-h]");
    const opensText = await opensCard.innerText();
    check("site page shows the client's opens with time on page, scroll and taps", /Opened \d+×/.test(opensText) && opensText.includes("42 s") && opensText.includes("75%") && opensText.includes("phone 1×"), opensText);
    const resCard = p.locator("[aria-labelledby=requests-h]");
    check("site page shows the name, the wishes and the file name", (await resCard.innerText()).includes("Ana Novak") && (await resCard.innerText()).includes("Prosim večji logotip.") && (await resCard.innerText()).includes("logo.png"), await resCard.innerText());
    const orderCard = p.locator("[aria-labelledby=order-h]");
    check("admin shows the confirmation: no reference permission, second payment 225 EUR", (await orderCard.innerText()).includes("not allowed") && (await orderCard.innerText()).includes("225 EUR"), await orderCard.innerText());
    await resCard.getByRole("button", { name: "Mark as handled" }).first().click();
    await resCard.getByText("handled", { exact: true }).first().waitFor({ timeout: 15_000 });
    check("a request can be marked as handled", (await resCard.getByRole("button", { name: "Mark as handled" }).count()) === 0);
    // the marketing site: wrong code, then the real code redirects to the preview host
    run("pnpm", ["exec", "next", "dev", "-p", String(MARKETING_PORT)], MARKETING_DIR, {
      CONTROL_PLANE_URL: ADMIN_URL, MARKETING_API_KEY: adminEnv.MARKETING_API_KEY as string,
      PREVIEW_ROOT_DOMAIN: `localhost:${SITE_PORT}`, PREVIEW_SCHEME: "http",
    }, "marketing");
    await waitFor(MARKETING_PORT, "/", undefined, 120_000);
    // `localhost` and `<slug>.localhost` are different sites for the browser (like spletne.com -> <slug>.spletne.com),
    // so the SameSite=Strict session cookie is exercised the way it is in production.
    const marketing = `http://localhost:${MARKETING_PORT}`;
    const mp = await (await browser.newContext()).newPage();
    const ticketUrls: string[] = [];
    mp.on("request", (r) => { if (r.url().includes("/gate?t=")) ticketUrls.push(r.url()); });
    await mp.goto(`${marketing}/#preview`, { timeout: 120_000 });
    await mp.locator('input[name=code]').fill("AAAAAA");
    await mp.locator("#preview button[type=submit]").click();
    await mp.getByText("Geslo je napačno").waitFor({ timeout: 60_000 });
    check("marketing site: unknown code shows the not-found message", true);
    await mp.locator('input[name=code]').fill(password);
    await mp.locator("#preview button[type=submit]").click();
    await mp.getByText("Geslo je napačno").waitFor({ timeout: 60_000 });
    check("marketing site: the password from before the rotation no longer opens the preview", true);
    await mp.locator('input[name=code]').fill(newPw.toLowerCase());
    await mp.locator("#preview button[type=submit]").click();
    await mp.waitForURL(new RegExp(`^http://${SITE_HOST.replace(".", "\\.")}/(?!gate)`), { timeout: 60_000 });
    check("marketing site: the code opens the preview already signed in (no second password)", await mp.getByText("Novo besedilo, ki ga je uredil partner.").isVisible() && !mp.url().includes("/gate"), mp.url());
    const loggedIn = (await mp.context().cookies()).some((c) => c.name === "spl_session" && c.domain.includes("localhost"));
    check("the preview's session cookie was set by the ticket handoff", loggedIn);
    const used = await (await browser.newContext()).newPage();
    await used.goto(ticketUrls[0] ?? "about:blank");
    check("the same ticket link used again shows the password form", (await used.locator("input[name=password]").count()) === 1 && (await used.getByText("Povezava je potekla").count()) === 1);
    const direct = await (await browser.newContext()).newPage();
    await direct.goto(`http://${SITE_HOST}/`);
    check("opening the preview link directly still asks for the password", direct.url().includes("/gate"), direct.url());

    // a draft that was not published must not be visible
    await p.goto(`${ADMIN_URL}/sites/${SLUG}/content`);
    await openSection("Hero");
    await p.getByLabel("Subtitle").fill("Samo osnutek.");
    await p.getByRole("button", { name: "Save draft" }).click();
    await p.getByText("Draft saved.").waitFor({ timeout: 10_000 });
    await cp.reload();
    check("unpublished draft stays invisible", !(await cp.getByText("Samo osnutek.").isVisible()));
    // invalid content is rejected server-side
    // The textarea's maxlength stops typing; strip it to prove the server enforces the limit itself.
    await p.getByLabel("Subtitle").evaluate((el) => el.removeAttribute("maxlength"));
    await p.getByLabel("Subtitle").fill("x".repeat(2100));
    await p.getByRole("button", { name: "Save draft" }).click();
    try {
      await p.locator(".msg.err").waitFor({ timeout: 10_000 });
      check("server rejects over-long content", true);
    } catch {
      check("server rejects over-long content", false, `msgs=${JSON.stringify(await p.locator(".msg").allInnerTexts())} len=${(await p.getByLabel("Subtitle").inputValue()).length}`);
    }

    // Delete: access ends at once, a notice stays until closed, and the request waits for the manual teardown
    await cp.goto(`http://${SITE_HOST}/`);
    const nsDel = cp.locator("#naslednji-koraki");
    await nsDel.getByRole("button", { name: "Izbriši spletno stran" }).click();
    const delDialog = cp.locator("dialog[open]");
    await delDialog.waitFor({ timeout: 10_000 });
    check("delete asks for confirmation, with no reason field", (await delDialog.locator("textarea").count()) === 0);
    await delDialog.getByRole("button", { name: "Pošlji zahtevo za izbris" }).click();
    const toast = cp.getByRole("alertdialog");
    await toast.getByText("v roku 24 ur").waitFor({ timeout: 20_000 });
    check("after deleting, a pop-up says the site is removed within 24 hours", true);
    await toast.getByRole("button", { name: "Zapri" }).click();
    let loggedOut = false;
    for (let i = 0; i < 15 && !loggedOut; i++) {
      try {
        await cp.goto(`http://${SITE_HOST}/`);
      } catch (error) {
        // The dialog's own reload (after "Zapri") can abort this navigation; try again on the next round. Anything else is a real failure.
        if (!(error instanceof Error) || !error.message.includes("ERR_ABORTED")) throw error;
        await cp.waitForTimeout(1_000);
        continue;
      }
      loggedOut = cp.url().includes("/gate");
      if (!loggedOut) await cp.waitForTimeout(3_000);
    }
    check("the open session ends within seconds of the delete", loggedOut, cp.url());
    const revoked = await post(newPw, "9.9.9.6");
    check("the password no longer works after the delete", revoked.status !== 303, `${revoked.status}`);

    await p.goto(`${ADMIN_URL}/`);
    check("admin dashboard lists the delete request under Needs attention", await p.getByRole("heading", { name: "Needs attention" }).isVisible() && (await p.locator(".reqs .chip.req").allInnerTexts()).join(",") === "Delete", (await p.locator(".reqs").allInnerTexts()).join("|"));
    await p.goto(`${ADMIN_URL}/sites/${SLUG}`);
    const reqCard = p.locator("[aria-labelledby=requests-h]");
    check("site page shows the delete-by checklist", (await reqCard.innerText()).includes("spletne teardown") && (await reqCard.innerText()).includes("already revoked"), await reqCard.innerText());
    await reqCard.getByRole("button", { name: "Mark as handled" }).first().click();
    await reqCard.getByText("handled", { exact: true }).first().waitFor({ timeout: 15_000 });
    check("a request can be marked as handled", (await reqCard.getByRole("button", { name: "Mark as handled" }).count()) === 0);
  } finally {
    await browser.close();
  }

  // 10. expiry + teardown
  const td = await cli(["teardown", SLUG, "--yes"]);
  check("cli teardown marks site deleted and removes the folder", td.code === 0 && !existsSync(siteDir), td.out);
  const after = await post(password, "9.9.9.5");
  check("deleted site no longer logs anyone in", after.status !== 303, `${after.status}`);
}

main()
  .catch((error: unknown) => { failures++; results.push(`FAIL  crashed -> ${error instanceof Error ? error.stack : String(error)}`); })
  .finally(async () => {
    for (const c of children) c.kill("SIGTERM");
    if (mongoUri && throwawayDb.startsWith("spl_e2e_")) {
      const client = new MongoClient(mongoUri);
      try { await client.connect(); await client.db(throwawayDb).dropDatabase(); results.push(`INFO  dropped throwaway database ${throwawayDb}`); }
      catch (error) { failures++; results.push(`FAIL  could not drop ${throwawayDb} -> ${String(error)}`); }
      finally { await client.close(); }
    }
    const dir = join(ROOT, "sites", SLUG);
    if (existsSync(dir)) rmSync(dir, { recursive: true });
    // The run's `pnpm install` added the demo site to pnpm-lock.yaml; restore it so the lockfile never gets committed with a ghost site.
    await runToEnd("pnpm", ["install", "--offline"], ROOT, {});
    console.log(results.join("\n"));
    console.log(`\n${failures === 0 ? "ALL PASSED" : `${failures} FAILED`} (${results.length} checks)`);
    process.exit(failures === 0 ? 0 : 1);
  });
