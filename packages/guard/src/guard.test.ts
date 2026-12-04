import { describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import {
  createGateHandlers,
  type TicketRedeemer,
  createGuard,
  createMemoryRateLimiter,
  createStatusCheck,
  safeNextPath,
  sessionCookieName,
  signSession,
  verifySession,
  type PasswordVerifier,
} from "./index";

const SECRET = "x".repeat(40);
const HOST = "acme.spletne.com";
const COOKIE = sessionCookieName(true);
const noSleep = async () => {};

const req = (path: string, init: { headers?: Record<string, string>; cookie?: string; method?: string } = {}) =>
  new NextRequest(`https://${HOST}${path}`, {
    method: init.method ?? "GET",
    headers: {
      host: HOST,
      accept: "text/html",
      ...(init.cookie ? { cookie: `${COOKIE}=${init.cookie}` } : {}),
      ...init.headers,
    },
  });

describe("session", () => {
  it("round-trips and binds to host", async () => {
    const { token } = await signSession({ siteId: "s1", host: HOST, secret: SECRET, ttlSeconds: 60 });
    expect((await verifySession(token, { secret: SECRET, host: HOST }))?.siteId).toBe("s1");
    expect(await verifySession(token, { secret: SECRET, host: "other.spletne.com" })).toBeNull();
    expect(await verifySession(token, { secret: "y".repeat(40), host: HOST })).toBeNull();
    expect(await verifySession("garbage", { secret: SECRET, host: HOST })).toBeNull();
  });

  it("caps lifetime at the site expiry", async () => {
    const notAfter = Math.floor(Date.now() / 1000) + 30;
    const { expiresAt } = await signSession({ siteId: "s", host: HOST, secret: SECRET, ttlSeconds: 3600, notAfter });
    expect(expiresAt).toBe(notAfter);
    await expect(
      signSession({ siteId: "s", host: HOST, secret: SECRET, ttlSeconds: 3600, notAfter: 1 }),
    ).rejects.toThrow();
  });

  it("rejects short secrets loudly", async () => {
    await expect(signSession({ siteId: "s", host: HOST, secret: "short", ttlSeconds: 60 })).rejects.toThrow(/at least/);
  });
});

describe("proxy", () => {
  const proxy = createGuard({ secret: SECRET });

  it("redirects unauthenticated documents to the gate", async () => {
    const res = await proxy(req("/menu?x=1"));
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toContain("/gate?next=%2Fmenu%3Fx%3D1");
    expect(res.headers.get("x-robots-tag")).toContain("noindex");
  });

  it("401s unauthenticated assets, chunks and server actions", async () => {
    for (const path of ["/_next/static/chunks/a.js", "/images/hero.jpg"]) {
      const res = await proxy(req(path, { headers: { accept: "*/*" } }));
      expect(res.status).toBe(401);
    }
    const action = await proxy(req("/", { method: "POST", headers: { accept: "text/x-component" } }));
    expect(action.status).toBe(401);
  });

  it("serves a deny-all robots.txt including AI agents", async () => {
    const res = await proxy(req("/robots.txt"));
    const body = await res.text();
    expect(body).toContain("User-agent: GPTBot");
    expect(body).toContain("User-agent: ClaudeBot");
    expect(body).toContain("Disallow: /");
  });

  it("lets the gate through and valid sessions pass", async () => {
    expect((await proxy(req("/gate"))).headers.get("x-middleware-next")).toBe("1");
    const { token } = await signSession({ siteId: "s1", host: HOST, secret: SECRET, ttlSeconds: 60 });
    const ok = await proxy(req("/", { cookie: token }));
    expect(ok.headers.get("x-middleware-next")).toBe("1");
    expect(ok.headers.get("cache-control")).toContain("no-store");
  });

  it("rejects a token minted for another host", async () => {
    const { token } = await signSession({ siteId: "s1", host: "other.spletne.com", secret: SECRET, ttlSeconds: 60 });
    expect((await proxy(req("/", { cookie: token }))).status).toBe(303);
  });

  it("lets a verified machine call bypass the gate, and nothing else", async () => {
    const guard = createGuard({
      secret: SECRET,
      bypass: (r) => r.nextUrl.pathname === "/api/revalidate" && r.headers.get("authorization") === "Bearer ok",
    });
    const call = (path: string, auth: string) => guard(req(path, { method: "POST", headers: { accept: "*/*", authorization: auth } }));
    expect((await call("/api/revalidate", "Bearer ok")).headers.get("x-middleware-next")).toBe("1");
    expect((await call("/api/revalidate", "Bearer bad")).status).toBe(401);
    expect((await call("/secret", "Bearer ok")).status).toBe(401);
  });

  it("honours checkSession revocation", async () => {
    const revoking = createGuard({ secret: SECRET, checkSession: async () => false });
    const { token } = await signSession({ siteId: "s1", host: HOST, secret: SECRET, ttlSeconds: 60 });
    expect((await revoking(req("/", { cookie: token }))).status).toBe(303);
  });
});

describe("gate handlers", () => {
  const post = (fields: Record<string, string>, headers: Record<string, string> = {}) =>
    new Request(`https://${HOST}/gate`, {
      method: "POST",
      headers: { host: HOST, origin: `https://${HOST}`, "x-forwarded-for": "1.2.3.4", ...headers },
      body: new URLSearchParams(fields),
    });

  const okVerifier: PasswordVerifier = async ({ password }) =>
    password === "correct"
      ? { ok: true, siteId: "s1", notAfter: Math.floor(Date.now() / 1000) + 3600 }
      : { ok: false, reason: "invalid" };

  it("sets a hardened session cookie on success", async () => {
    const { POST } = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier, sleep: noSleep });
    const res = await POST(post({ password: "correct", next: "/menu" }));
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/menu");
    const cookie = res.headers.get("set-cookie") ?? "";
    expect(cookie).toContain(`${COOKIE}=`);
    expect(cookie).toMatch(/HttpOnly/i);
    expect(cookie).toMatch(/Secure/i);
    expect(cookie).toMatch(/SameSite=strict/i);
    expect(cookie).not.toMatch(/Domain=/i);
  });

  it("returns a generic 401 and delays on a wrong password", async () => {
    const sleep = vi.fn(noSleep);
    const { POST } = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier, sleep, failDelayMs: 400 });
    const res = await POST(post({ password: "nope" }));
    expect(res.status).toBe(401);
    expect(res.headers.get("set-cookie")).toBeNull();
    expect(sleep).toHaveBeenCalledWith(400);
  });

  it("blocks cross-origin posts and open redirects", async () => {
    const { POST } = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier, sleep: noSleep });
    expect((await POST(post({ password: "correct" }, { origin: "https://evil.com" }))).status).toBe(403);
    const res = await POST(post({ password: "correct", next: "//evil.com" }));
    expect(res.headers.get("location")).toBe("/");
    expect(safeNextPath("https://evil.com")).toBe("/");
    expect(safeNextPath("/\\evil.com")).toBe("/");
  });

  it("handles Origin: null from no-referrer pages via Sec-Fetch-Site, and never 500s on junk", async () => {
    const { POST } = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier, sleep: noSleep });
    const ok = await POST(post({ password: "correct" }, { origin: "null", "sec-fetch-site": "same-origin" }));
    expect(ok.status).toBe(303);
    expect((await POST(post({ password: "correct" }, { origin: "null", "sec-fetch-site": "cross-site" }))).status).toBe(403);
    expect((await POST(post({ password: "correct" }, { origin: "null" }))).status).toBe(403);
    expect((await POST(post({ password: "correct" }, { origin: "not a url" }))).status).toBe(403);
    expect((await POST(post({ password: "correct" }, { "sec-fetch-site": "cross-site" }))).status).toBe(403);
  });

  it("rate limits per host+ip before verifying", async () => {
    const verify = vi.fn(okVerifier);
    const { POST } = createGateHandlers({
      secret: SECRET,
      verifyPassword: verify,
      rateLimiter: createMemoryRateLimiter({ limit: 2, windowMs: 60_000 }),
      sleep: noSleep,
    });
    await POST(post({ password: "a" }));
    await POST(post({ password: "b" }));
    const res = await POST(post({ password: "c" }));
    expect(res.status).toBe(429);
    expect(verify).toHaveBeenCalledTimes(2);
    expect(res.headers.get("retry-after")).toBeTruthy();
  });

  it("requires a valid Turnstile token and fails closed", async () => {
    const verify = vi.fn(okVerifier);
    const turnstile = { siteKey: "sk", secretKey: "sec" };
    const fetchOk = vi.fn(async () => Response.json({ success: true }));
    const fetchDown = vi.fn(async () => { throw new Error("network"); });
    vi.spyOn(console, "error").mockImplementation(() => {});

    const good = createGateHandlers({ secret: SECRET, verifyPassword: verify, turnstile, fetchImpl: fetchOk as unknown as typeof fetch, sleep: noSleep });
    expect((await good.POST(post({ password: "correct" }))).status).toBe(400); // no token
    expect((await good.POST(post({ password: "correct", "cf-turnstile-response": "t" }))).status).toBe(303);

    const down = createGateHandlers({ secret: SECRET, verifyPassword: verify, turnstile, fetchImpl: fetchDown as unknown as typeof fetch, sleep: noSleep });
    expect((await down.POST(post({ password: "correct", "cf-turnstile-response": "t" }))).status).toBe(400);
  });

  it("maps expired/locked results and verifier outages", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const mk = (v: PasswordVerifier) => createGateHandlers({ secret: SECRET, verifyPassword: v, sleep: noSleep }).POST;
    expect((await mk(async () => ({ ok: false, reason: "expired" }))(post({ password: "x" }))).status).toBe(403);
    expect((await mk(async () => ({ ok: false, reason: "locked", retryAfterSec: 90 }))(post({ password: "x" }))).headers.get("retry-after")).toBe("90");
    expect((await mk(async () => { throw new Error("down"); })(post({ password: "x" }))).status).toBe(503);
  });

  it("renders a script-free, noindex gate page with strict CSP", async () => {
    const { GET } = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier });
    const res = await GET(new Request(`https://${HOST}/gate?next=/a`));
    const html = await res.text();
    expect(html).not.toContain("<script");
    expect(html).toContain("noindex");
    expect(res.headers.get("content-security-policy")).toContain("default-src 'none'");
  });
});

describe("gate: login ticket from spletne.com", () => {
  const get = (query: string, headers: Record<string, string> = {}) =>
    new Request(`https://${HOST}/gate${query}`, { method: "GET", headers: { host: HOST, "x-forwarded-for": "1.2.3.4", ...headers } });
  const okVerifier: PasswordVerifier = async () => ({ ok: false, reason: "invalid" });
  const redeemer: TicketRedeemer = async ({ ticket }) =>
    ticket === "good-ticket-0123456789"
      ? { ok: true, siteId: "s1", notAfter: Math.floor(Date.now() / 1000) + 3600 }
      : ticket === "old-ticket-0123456789"
        ? { ok: false, reason: "expired" }
        : { ok: false, reason: "invalid" };

  it("signs the visitor in with 200 + cookie + a self-navigating page, not a redirect (SameSite=Strict)", async () => {
    const { GET } = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier, redeemTicket: redeemer, sleep: noSleep });
    const res = await GET(get("?t=good-ticket-0123456789"));
    expect(res.status).toBe(200);
    expect(res.headers.get("location")).toBeNull();
    const cookie = res.headers.get("set-cookie") ?? "";
    expect(cookie).toContain(`${COOKIE}=`);
    expect(cookie).toMatch(/HttpOnly/i);
    expect(cookie).toMatch(/SameSite=strict/i);
    const body = await res.text();
    expect(body).toContain('http-equiv="refresh" content="0;url=/"');
    expect(res.headers.get("cache-control")).toContain("no-store");
    expect(res.headers.get("referrer-policy")).toBe("no-referrer");
  });

  it("only follows a safe next path", async () => {
    const { GET } = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier, redeemTicket: redeemer, sleep: noSleep });
    expect(await (await GET(get("?t=good-ticket-0123456789&next=/blog"))).text()).toContain("url=/blog");
    expect(await (await GET(get("?t=good-ticket-0123456789&next=//evil.com"))).text()).toContain('url=/"');
  });

  it("falls back to the password form for a bad or used ticket, without a cookie", async () => {
    const sleep = vi.fn(noSleep);
    const { GET } = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier, redeemTicket: redeemer, sleep, failDelayMs: 400 });
    const bad = await GET(get("?t=bad-ticket-0123456789"));
    expect(bad.status).toBe(401);
    expect(bad.headers.get("set-cookie")).toBeNull();
    const html = await bad.text();
    expect(html).toContain('name="password"');
    expect(html).toContain("Povezava je potekla");
    expect(sleep).toHaveBeenCalledWith(400);
    const old = await GET(get("?t=old-ticket-0123456789"));
    expect(old.status).toBe(403);
    expect((await old.text())).toContain("potekel");
    expect((await GET(get(`?t=${"x".repeat(300)}`))).status).toBe(401);
  });

  it("ignores the ticket when no redeemer is configured (an older site) and shows the plain form", async () => {
    const { GET } = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier });
    const res = await GET(get("?t=good-ticket-0123456789"));
    expect(res.status).toBe(200);
    expect(res.headers.get("set-cookie")).toBeNull();
    expect(await res.text()).toContain('name="password"');
  });

  it("rate limits ticket attempts like password attempts and survives a failing control plane", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const redeem = vi.fn(redeemer);
    const limited = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier, redeemTicket: redeem, rateLimiter: createMemoryRateLimiter({ limit: 1, windowMs: 60_000 }), sleep: noSleep });
    await limited.GET(get("?t=bad-ticket-0123456789"));
    expect((await limited.GET(get("?t=bad-ticket-0123456789"))).status).toBe(429);
    expect(redeem).toHaveBeenCalledTimes(1);
    const down = createGateHandlers({ secret: SECRET, verifyPassword: okVerifier, redeemTicket: async () => { throw new Error("down"); }, sleep: noSleep });
    expect((await down.GET(get("?t=good-ticket-0123456789"))).status).toBe(503);
  });
});

describe("createStatusCheck", () => {
  const opts = (f: unknown, now: () => number = () => 0) =>
    ({ baseUrl: "https://app.spletne.com/", slug: "acme", token: "tok", fetchImpl: f as typeof fetch, now }) as const;

  it("asks the control plane with the site token and caches the answer briefly", async () => {
    let t = 0;
    const f = vi.fn(async () => Response.json({ status: "live" }));
    const check = createStatusCheck(opts(f, () => t));
    expect(await check()).toBe(true);
    expect(await check()).toBe(true);
    expect(f).toHaveBeenCalledTimes(1);
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://app.spletne.com/api/sites/acme/status");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer tok");
    t = 16_000;
    await check();
    expect(f).toHaveBeenCalledTimes(2);
  });

  it("ends the session once the site is no longer live or no longer exists", async () => {
    expect(await createStatusCheck(opts(async () => Response.json({ status: "expired" })))()).toBe(false);
    expect(await createStatusCheck(opts(async () => new Response("{}", { status: 404 })))()).toBe(false);
  });

  it("keeps the session when the control plane is unreachable, using the last known answer", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    let t = 0;
    let up = true;
    const f = vi.fn(async () => {
      if (!up) throw new Error("down");
      return Response.json({ status: "expired" });
    });
    const check = createStatusCheck(opts(f, () => t));
    expect(await check()).toBe(false);
    up = false;
    t = 20_000;
    expect(await check()).toBe(false); // last known: revoked stays revoked
    const fresh = createStatusCheck(opts(f, () => t));
    expect(await fresh()).toBe(true); // nothing known yet: fail open
  });
});

describe("visit reporting", () => {
  const setup = () => {
    const calls: Array<{ url: string; body: Record<string, unknown>; auth: string | null }> = [];
    const fetchImpl = (async (url: string, init: RequestInit) => {
      calls.push({ url, body: JSON.parse(String(init.body)), auth: new Headers(init.headers).get("authorization") });
      return new Response("{}");
    }) as unknown as typeof fetch;
    const guard = createGuard({ secret: SECRET, visits: { baseUrl: "https://app.spletne.com/", slug: "acme", token: "tok", fetchImpl } });
    return { calls, guard };
  };
  const session = async () => (await signSession({ siteId: "s", host: HOST, secret: SECRET, ttlSeconds: 600 })).token;
  const nav = { "sec-fetch-dest": "document", "user-agent": "Mozilla/5.0 (iPhone)", "x-vercel-ip-country": "SI", "x-vercel-ip-city": "Ljubljana" };
  const flush = () => new Promise((r) => setTimeout(r, 0));

  it("reports a signed-in page load, with the session id and geo", async () => {
    const { calls, guard } = setup();
    await guard(req("/", { cookie: await session(), headers: { ...nav, "x-real-ip": "1.2.3.4" } }));
    await flush();
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({ url: "https://app.spletne.com/api/sites/acme/visit", auth: "Bearer tok" });
    expect(calls[0]?.body).toMatchObject({ ip: "1.2.3.4", country: "SI", city: "Ljubljana", userAgent: "Mozilla/5.0 (iPhone)" });
    expect(typeof calls[0]?.body.sid).toBe("string");
  });

  it("ignores logged-out requests, assets, prefetches and router fetches", async () => {
    const { calls, guard } = setup();
    const cookie = await session();
    await guard(req("/", { headers: nav })); // no session: redirected to the gate
    await guard(req("/_next/static/a.js", { cookie, headers: { accept: "*/*", "sec-fetch-dest": "script" } }));
    await guard(req("/", { cookie, headers: { ...nav, "sec-purpose": "prefetch" } }));
    await guard(req("/", { cookie, headers: { ...nav, rsc: "1" } }));
    await guard(req("/", { cookie, method: "HEAD", headers: nav }));
    await flush();
    expect(calls).toHaveLength(0);
  });

  it("relays the beacon numbers for the session, clamped, and never trusts a body session id", async () => {
    const { calls, guard } = setup();
    const res = await guard(
      new NextRequest(`https://${HOST}/__spl/t`, {
        method: "POST",
        headers: { host: HOST, cookie: `${COOKIE}=${await session()}`, "sec-fetch-site": "same-origin", "content-type": "application/json" },
        body: JSON.stringify({ sid: "forged", activeSec: 99999999, maxScroll: 140, taps: { phone: 2, email: -1, cta: "x" } }),
      }),
    );
    await flush();
    expect(res.status).toBe(204);
    expect(calls[0]?.url).toBe("https://app.spletne.com/api/sites/acme/engagement");
    expect(calls[0]?.body).toMatchObject({ activeSec: 14400, maxScroll: 100, taps: { phone: 2, email: 0, cta: 0 } });
    expect(calls[0]?.body.sid).not.toBe("forged");
  });

  it("refuses a cross-site beacon and an anonymous one", async () => {
    const { calls, guard } = setup();
    const cross = await guard(
      new NextRequest(`https://${HOST}/__spl/t`, {
        method: "POST",
        headers: { host: HOST, cookie: `${COOKIE}=${await session()}`, "sec-fetch-site": "cross-site" },
        body: "{}",
      }),
    );
    const anon = await guard(new NextRequest(`https://${HOST}/__spl/t`, { method: "POST", headers: { host: HOST }, body: "{}" }));
    expect(cross.status).toBe(403);
    expect(anon.status).toBe(401);
    expect(calls).toHaveLength(0);
  });

  it("still serves the page when the control plane is down", async () => {
    const fetchImpl = (async () => { throw new Error("down"); }) as unknown as typeof fetch;
    const guard = createGuard({ secret: SECRET, visits: { baseUrl: "https://x", slug: "acme", token: "t", fetchImpl } });
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await guard(req("/", { cookie: await session(), headers: nav }));
    await flush();
    expect(res.status).toBe(200);
    expect(err).toHaveBeenCalled();
    err.mockRestore();
  });
});
