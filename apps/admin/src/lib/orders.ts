import { FINAL_PAYMENT_EUR, FIRST_PAYMENT_EUR, REFERENCE_SURCHARGE_EUR } from "@spletne/next-steps/copy";
import { hashToken } from "./crypto";
import { emailConfigured, notifyInbox, sendMail } from "./mailer";
import { REQUEST_LIMIT, type Deps } from "./services";
import type { OrderRecord } from "./types";

/**
 * Step 2 of an order, "Potrditev naročila". The client fills it in the preview right after sending their content (step 1),
 * in the same dialog. Each step reaches the inbox as its own email ("1/2", "2/2"), so we can see where clients stop and
 * how long they take. After step 2 the partner sends the 59 EUR Stripe payment link by hand.
 */
/** Bump when the offer terms in the dialog change, so each order records which wording the client accepted. */
export const ORDER_TERMS_VERSION = "2026-11-30";

const nowOf = (d: Deps) => (d.now ?? (() => new Date()))();

export const finalPaymentFor = (referenceAllowed: boolean): number =>
  FINAL_PAYMENT_EUR + (referenceAllowed ? 0 : REFERENCE_SURCHARGE_EUR);

/** "12 min", "3 h 5 min", "2 d 4 h": how long the client took between the two steps. */
export function formatGap(ms: number): string {
  const min = Math.max(0, Math.round(ms / 60_000));
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} h ${min % 60} min`;
  return `${Math.floor(h / 24)} d ${h % 24} h`;
}

export type ConfirmOutcome =
  | { ok: true; order: OrderRecord; emailed: boolean }
  | { ok: false; reason: "not_found" | "limited" };

/**
 * Records the client's confirmation (saved first; the notification email is best effort, like client requests).
 * `token` is the calling site's own bearer token. Confirming again (e.g. a corrected email) adds another record; the
 * newest one counts.
 */
export async function confirmOrder(
  deps: Deps,
  input: { token: string; slug: string; companyName: string; email: string; referenceAllowed: boolean; ip: string; userAgent: string },
  fetchImpl: typeof fetch = fetch,
): Promise<ConfirmOutcome> {
  const site = await deps.store.getSiteByTokenHash(hashToken(input.token));
  if (!site || site.slug !== input.slug || site.status === "deleted") return { ok: false, reason: "not_found" };
  const now = nowOf(deps);
  const earlier = await deps.store.listOrders(site.slug);
  if (earlier.filter((o) => o.acceptedAt.getTime() > now.getTime() - REQUEST_LIMIT.windowMs).length >= REQUEST_LIMIT.max) {
    return { ok: false, reason: "limited" };
  }

  const order: OrderRecord = {
    id: crypto.randomUUID(),
    slug: site.slug,
    companyName: input.companyName,
    email: input.email.toLowerCase(),
    referenceAllowed: input.referenceAllowed,
    finalPaymentEur: finalPaymentFor(input.referenceAllowed),
    termsVersion: ORDER_TERMS_VERSION,
    acceptedAt: now,
    ip: input.ip,
    userAgent: input.userAgent,
  };
  await deps.store.insertOrder(order);

  const inbox = notifyInbox();
  if (!inbox || !emailConfigured()) {
    console.warn("[admin] order saved, but no email was sent (NOTIFY_EMAIL / RESEND_API_KEY / MAIL_FROM not all set)", { slug: order.slug });
    return { ok: true, order, emailed: false };
  }
  const materials = (await deps.store.listRequests({ slug: site.slug }))
    .filter((r) => r.kind === "reserve")
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0];
  try {
    await sendMail({
      to: inbox,
      replyTo: order.email,
      subject: `[2/2] Order confirmed: ${site.businessName}`,
      text: [
        `Step 2 of 2: the client CONFIRMED THE ORDER. Send them the ${FIRST_PAYMENT_EUR} EUR Stripe payment link (client_reference_id = ${order.slug}).`,
        "",
        `Company:   ${order.companyName}`,
        `Email:     ${order.email}`,
        `Preview:   https://${site.host}`,
        `Reference: ${order.referenceAllowed ? "allowed" : "NOT allowed"} → second payment ${order.finalPaymentEur} EUR`,
        `Terms:     B2B + offer terms accepted (version ${order.termsVersion}) at ${order.acceptedAt.toISOString()}`,
        `Step 1:    ${materials ? `content sent ${materials.createdAt.toISOString()} (${formatGap(now.getTime() - materials.createdAt.getTime())} before this)` : "no content request on record"}`,
        `Client:    ${order.ip || "-"} · ${order.userAgent || "-"}`,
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
