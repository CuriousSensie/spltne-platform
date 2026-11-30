import { createHmac, hkdfSync } from "node:crypto";
import { FINAL_PAYMENT_EUR, FIRST_PAYMENT_EUR, REFERENCE_SURCHARGE_EUR } from "@spletne/next-steps/copy";
import { safeEqual } from "./crypto";
import { emailConfigured, notifyInbox, sendMail } from "./mailer";
import type { Deps } from "./services";
import type { OrderRecord } from "./types";

/**
 * Step 2 of an order. After reviewing what the client sent from their preview, the partner copies an order link from
 * the admin and emails it. It opens "Potrditev naročila" on spletne.com, which resolves the link here, records the
 * client's confirmation here, then sends them to the 59 EUR Stripe payment.
 *
 * The link carries a signed `slug.expiry`. The key is derived from CODE_PEPPER with its own label, so there is no extra
 * secret to set, and it is useless for anything else.
 */
export const ORDER_LINK_DAYS = 14;
/** Bump when the offer terms on spletne.com change, so each order records which wording the client accepted. */
export const ORDER_TERMS_VERSION = "2026-11-30";

const DAY_MS = 24 * 60 * 60 * 1000;
const nowOf = (d: Deps) => (d.now ?? (() => new Date()))();

function linkKey(pepper: string): Buffer {
  return Buffer.from(hkdfSync("sha256", pepper, "spletne-order-link", "hmac-sha256/v1", 32));
}

const sign = (payload: string, pepper: string) => createHmac("sha256", linkKey(pepper)).update(payload).digest("base64url");

export function signOrderToken(deps: Deps, slug: string): { token: string; expiresAt: Date } {
  const expiresAt = new Date(nowOf(deps).getTime() + ORDER_LINK_DAYS * DAY_MS);
  const payload = `${slug}.${Math.floor(expiresAt.getTime() / 1000)}`;
  return { token: `${payload}.${sign(payload, deps.codePepper)}`, expiresAt };
}

/** The slug the token was made for, or null when it is malformed, forged or expired. */
export function verifyOrderToken(deps: Deps, token: string): string | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [slug, exp, mac] = parts as [string, string, string];
  if (!/^[a-z0-9-]{1,40}$/.test(slug) || !/^\d{1,12}$/.test(exp)) return null;
  if (!safeEqual(mac, sign(`${slug}.${exp}`, deps.codePepper))) return null;
  if (Number(exp) * 1000 <= nowOf(deps).getTime()) return null;
  return slug;
}

/** The full link the partner sends to the client. */
export function orderLink(deps: Deps, slug: string): { url: string; expiresAt: Date } {
  const { token, expiresAt } = signOrderToken(deps, slug);
  // MARKETING_SITE_URL only for local testing (spletne.com on localhost); production uses the root domain.
  const url = new URL("/narocilo", process.env.MARKETING_SITE_URL?.trim() || `https://${deps.rootDomain}`);
  url.searchParams.set("t", token);
  return { url: url.toString(), expiresAt };
}

export interface ResolvedOrder {
  slug: string;
  host: string;
  businessName: string;
  contactEmail: string;
}

/** What the confirmation page prefills. Null for a bad/expired link or a site that is gone. */
export async function resolveOrderToken(deps: Deps, token: string): Promise<ResolvedOrder | null> {
  const slug = verifyOrderToken(deps, token);
  if (!slug) return null;
  const site = await deps.store.getSiteBySlug(slug);
  if (!site || site.status === "deleted") return null;
  return { slug, host: site.host, businessName: site.businessName, contactEmail: site.contactEmail };
}

export const finalPaymentFor = (referenceAllowed: boolean): number =>
  FINAL_PAYMENT_EUR + (referenceAllowed ? 0 : REFERENCE_SURCHARGE_EUR);

export type ConfirmOutcome = { ok: true; order: OrderRecord; emailed: boolean } | { ok: false; reason: "invalid_link" };

/**
 * Records the client's confirmation (saved first; the notification email is best effort, like client requests).
 * Confirming again (e.g. a corrected email) adds another record; the newest one counts.
 */
export async function confirmOrder(
  deps: Deps,
  input: { token: string; companyName: string; email: string; referenceAllowed: boolean; ip: string; userAgent: string },
  fetchImpl: typeof fetch = fetch,
): Promise<ConfirmOutcome> {
  const resolved = await resolveOrderToken(deps, input.token);
  if (!resolved) return { ok: false, reason: "invalid_link" };
  const order: OrderRecord = {
    id: crypto.randomUUID(),
    slug: resolved.slug,
    companyName: input.companyName,
    email: input.email.toLowerCase(),
    referenceAllowed: input.referenceAllowed,
    finalPaymentEur: finalPaymentFor(input.referenceAllowed),
    termsVersion: ORDER_TERMS_VERSION,
    acceptedAt: nowOf(deps),
    ip: input.ip,
    userAgent: input.userAgent,
  };
  await deps.store.insertOrder(order);

  const inbox = notifyInbox();
  if (!inbox || !emailConfigured()) {
    console.warn("[admin] order saved, but no email was sent (NOTIFY_EMAIL / RESEND_API_KEY / MAIL_FROM not all set)", { slug: order.slug });
    return { ok: true, order, emailed: false };
  }
  try {
    await sendMail({
      to: inbox,
      replyTo: order.email,
      subject: `Order confirmed: ${order.companyName}`,
      text: [
        `The client confirmed the order and is being sent to the ${FIRST_PAYMENT_EUR} EUR Stripe payment (check Stripe; client_reference_id = ${order.slug}).`,
        "",
        `Company:   ${order.companyName}`,
        `Email:     ${order.email}`,
        `Preview:   https://${resolved.host}`,
        `Reference: ${order.referenceAllowed ? "allowed" : "NOT allowed"} → second payment ${order.finalPaymentEur} EUR`,
        `Terms:     B2B + offer terms accepted (version ${order.termsVersion}) at ${order.acceptedAt.toISOString()}`,
        "",
        `Admin: https://app.${deps.rootDomain}/sites/${order.slug}`,
        "Remember to extend the preview in the admin so it does not expire while you finish the design.",
      ].join("\n"),
    }, fetchImpl);
    return { ok: true, order, emailed: true };
  } catch (error) {
    console.error("[admin] order saved, but the notification email failed", { slug: order.slug, error });
    return { ok: true, order, emailed: false };
  }
}
