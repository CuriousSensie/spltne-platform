import { NextResponse } from "next/server";
import { applySecurityHeaders } from "./headers";
import type { RateLimiter } from "./ratelimit";
import { getClientIp, getRequestHost, safeNextPath } from "./request";
import { sessionCookieName, signSession } from "./session";

export type VerifyResult =
  | { ok: true; siteId: string; /** epoch seconds */ notAfter: number }
  | { ok: false; reason: "invalid" | "expired" | "locked"; retryAfterSec?: number };

/** Calls the control plane. Hashing + lockout state live there, not here. */
export type PasswordVerifier = (input: {
  password: string;
  ip: string;
  host: string;
}) => Promise<VerifyResult>;

/** Spends a one-time login ticket (issued after the client typed their code on spletne.com). */
export type TicketRedeemer = (input: { ticket: string; ip: string; host: string }) => Promise<VerifyResult>;

export interface GateCopy {
  title: string;
  passwordLabel: string;
  submit: string;
  invalid: string;
  ticketInvalid: string;
  expired: string;
  locked: string;
  tooMany: string;
  captcha: string;
  error: string;
}

export const DEFAULT_COPY_SL: GateCopy = {
  title: "Zasebni predogled",
  passwordLabel: "Geslo",
  submit: "Odpri predogled",
  invalid: "Napačno geslo.",
  ticketInvalid: "Povezava je potekla. Vnesite geslo.",
  expired: "Ta predogled je potekel. Pišite nam na info@spletne.com.",
  locked: "Preveč poskusov. Poskusite znova čez nekaj minut.",
  tooMany: "Preveč zahtev. Poskusite znova čez nekaj minut.",
  captcha: "Preverjanje ni uspelo. Poskusite znova.",
  error: "Prišlo je do napake. Poskusite znova.",
};

export interface GateOptions {
  secret: string;
  verifyPassword: PasswordVerifier;
  /**
   * Optional: lets `GET /gate?t=<ticket>` sign a visitor in without typing the password. Without it (or when the
   * ticket is bad or used) the normal password form is shown.
   */
  redeemTicket?: TicketRedeemer;
  /** Defaults to 12h. */
  sessionTtlSeconds?: number;
  secureCookie?: boolean;
  rateLimiter?: RateLimiter;
  /** Cloudflare Turnstile. Both set => captcha is required on login. */
  turnstile?: { siteKey: string; secretKey: string };
  copy?: Partial<GateCopy>;
  /** Minimum time a failed attempt takes, to blunt timing probes. */
  failDelayMs?: number;
  fetchImpl?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
}

const escapeHtml = (s: string): string =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

/**
 * Cross-site form posts get nothing. Our own pages send `Referrer-Policy:
 * no-referrer`, which makes browsers send `Origin: null` on same-origin
 * posts, so `Sec-Fetch-Site` is the signal that decides in that case.
 */
export function isSameOriginPost(headers: Headers, host: string): boolean {
  const fetchSite = headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") return false;
  const origin = headers.get("origin");
  if (!origin) return true; // non-browser client (curl, server-to-server)
  if (origin === "null") return fetchSite === "same-origin";
  try {
    return new URL(origin).host.toLowerCase() === host;
  } catch {
    return false;
  }
}

function renderPage(
  copy: GateCopy,
  opts: { next: string; message?: string; siteKey?: string },
): string {
  const turnstile = opts.siteKey
    ? `<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
<div class="cf-turnstile" data-sitekey="${escapeHtml(opts.siteKey)}"></div>`
    : "";
  return `<!doctype html>
<html lang="sl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>${escapeHtml(copy.title)}</title>
<style>
html{color-scheme:dark light}
body{margin:0;min-height:100dvh;display:grid;place-items:center;font:16px/1.5 system-ui,sans-serif;background:#04101e;color:#f2f4f8}
form{width:min(22rem,90vw);display:grid;gap:.9rem}
h1{font-size:1.25rem;margin:0 0 .25rem}
label{display:grid;gap:.35rem;font-size:.9rem}
input[type=password]{padding:.7rem .8rem;border-radius:.5rem;border:1px solid #3a4a62;background:#0b1a2e;color:inherit;font:inherit}
button{padding:.7rem 1rem;border:0;border-radius:.5rem;font:inherit;font-weight:600;background:#f2f4f8;color:#04101e;cursor:pointer}
.msg{color:#ff9d9d;font-size:.9rem;margin:0}
</style></head><body>
<form method="post" action="/gate">
<h1>${escapeHtml(copy.title)}</h1>
${opts.message ? `<p class="msg" role="alert">${escapeHtml(opts.message)}</p>` : ""}
<label>${escapeHtml(copy.passwordLabel)}
<input type="password" name="password" autocomplete="current-password" required autofocus></label>
<input type="hidden" name="next" value="${escapeHtml(opts.next)}">
${turnstile}
<button type="submit">${escapeHtml(copy.submit)}</button>
</form></body></html>`;
}

function htmlResponse(
  body: string,
  status: number,
  turnstile: boolean,
  extra?: Record<string, string>,
): NextResponse {
  const res = new NextResponse(body, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", ...extra },
  });
  applySecurityHeaders(res.headers);
  const cf = turnstile ? " https://challenges.cloudflare.com" : "";
  res.headers.set(
    "Content-Security-Policy",
    `default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'` +
      (turnstile
        ? `; script-src${cf}; frame-src${cf}; connect-src${cf}`
        : ""),
  );
  return res;
}

async function checkTurnstile(
  token: string,
  ip: string,
  secretKey: string,
  fetchImpl: typeof fetch,
): Promise<boolean> {
  try {
    const res = await fetchImpl(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({ secret: secretKey, response: token, remoteip: ip }),
      },
    );
    if (!res.ok) {
      console.error("[guard] turnstile verify HTTP", res.status);
      return false;
    }
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (error) {
    // Fail closed: if we can't verify the captcha, the attempt doesn't count.
    console.error("[guard] turnstile verify failed", error);
    return false;
  }
}

/** Route handlers for `app/gate/route.ts`: `export const { GET, POST } = ...` */
export function createGateHandlers(options: GateOptions) {
  const copy: GateCopy = { ...DEFAULT_COPY_SL, ...options.copy };
  const secure = options.secureCookie ?? true;
  const ttl = options.sessionTtlSeconds ?? 12 * 60 * 60;
  const failDelayMs = options.failDelayMs ?? 400;
  const fetchImpl = options.fetchImpl ?? fetch;
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const useTurnstile = Boolean(options.turnstile);

  async function fail(
    status: number,
    message: string,
    next: string,
    extra?: Record<string, string>,
  ): Promise<NextResponse> {
    await sleep(failDelayMs);
    return htmlResponse(
      renderPage(copy, { next, message, siteKey: options.turnstile?.siteKey }),
      status,
      useTurnstile,
      extra,
    );
  }

  /** Signs the session for a verified visitor and sets the cookie on `res`. */
  async function startSession(res: NextResponse, result: Extract<VerifyResult, { ok: true }>, host: string): Promise<void> {
    const { token, expiresAt } = await signSession({
      siteId: result.siteId,
      host,
      secret: options.secret,
      ttlSeconds: ttl,
      notAfter: result.notAfter,
    });
    res.cookies.set(sessionCookieName(secure), token, {
      httpOnly: true,
      secure,
      sameSite: "strict",
      path: "/",
      expires: new Date(expiresAt * 1000),
    });
  }

  async function GET(request: Request): Promise<NextResponse> {
    const url = new URL(request.url);
    const next = safeNextPath(url.searchParams.get("next"));
    const ticket = url.searchParams.get("t");

    if (ticket && options.redeemTicket) {
      const host = getRequestHost(request.headers);
      const ip = getClientIp(request.headers);
      if (options.rateLimiter) {
        const limit = await options.rateLimiter.hit(`${host}|${ip}`);
        if (!limit.allowed) return fail(429, copy.tooMany, next, { "Retry-After": String(limit.retryAfterSec) });
      }
      let result: VerifyResult;
      try {
        result = ticket.length <= 256 ? await options.redeemTicket({ ticket, ip, host }) : { ok: false, reason: "invalid" };
      } catch (error) {
        console.error("[guard] redeemTicket failed", error);
        return fail(503, copy.error, next);
      }
      if (!result.ok) return fail(result.reason === "expired" ? 403 : 401, result.reason === "expired" ? copy.expired : copy.ticketInvalid, next);

      // The session cookie is SameSite=Strict. A redirect chain that began on spletne.com counts as cross-site, so
      // the browser would not send the cookie on the redirect target and bounce the visitor back to the gate.
      // A page that navigates by itself is same-site: answer 200 and let the page send the visitor on.
      const target = escapeHtml(next);
      const res = htmlResponse(
        `<!doctype html><html lang="sl"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow,noarchive">` +
          `<meta http-equiv="refresh" content="0;url=${target}"><title>${escapeHtml(copy.title)}</title></head>` +
          `<body><noscript><a href="${target}">${escapeHtml(copy.submit)}</a></noscript></body></html>`,
        200,
        false,
      );
      await startSession(res, result, host);
      return res;
    }

    return htmlResponse(
      renderPage(copy, { next, siteKey: options.turnstile?.siteKey }),
      200,
      useTurnstile,
    );
  }

  async function POST(request: Request): Promise<NextResponse> {
    const host = getRequestHost(request.headers);
    const ip = getClientIp(request.headers);

    if (!isSameOriginPost(request.headers, host)) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const form = await request.formData();
    const password = form.get("password");
    const next = safeNextPath(String(form.get("next") ?? "/"));
    if (typeof password !== "string" || password.length === 0 || password.length > 256) {
      return fail(400, copy.invalid, next);
    }

    if (options.rateLimiter) {
      const limit = await options.rateLimiter.hit(`${host}|${ip}`);
      if (!limit.allowed) {
        return fail(429, copy.tooMany, next, { "Retry-After": String(limit.retryAfterSec) });
      }
    }

    if (options.turnstile) {
      const token = form.get("cf-turnstile-response");
      const human =
        typeof token === "string" &&
        token.length > 0 &&
        (await checkTurnstile(token, ip, options.turnstile.secretKey, fetchImpl));
      if (!human) return fail(400, copy.captcha, next);
    }

    let result;
    try {
      result = await options.verifyPassword({ password, ip, host });
    } catch (error) {
      console.error("[guard] verifyPassword failed", error);
      return fail(503, copy.error, next);
    }

    if (!result.ok) {
      if (result.reason === "expired") return fail(403, copy.expired, next);
      if (result.reason === "locked") {
        return fail(429, copy.locked, next, {
          ...(result.retryAfterSec ? { "Retry-After": String(result.retryAfterSec) } : {}),
        });
      }
      return fail(401, copy.invalid, next);
    }

    const res = new NextResponse(null, { status: 303, headers: { Location: next } });
    applySecurityHeaders(res.headers);
    await startSession(res, result, host);
    return res;
  }

  return { GET, POST };
}
