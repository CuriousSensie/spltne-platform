import { emailConfigured, notifyInbox, requestEmail, sendMail } from "./mailer";
import {
  DELETE_GRACE_DAYS, createRequest, markRequestNotified, type CreateRequestOutcome, type Deps,
} from "./services";
import type { RequestKind } from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;

/** The date after which a delete request may be carried out (we keep the site a few days, just in case). */
export const deleteByDate = (requestedAt: Date): Date => new Date(requestedAt.getTime() + DELETE_GRACE_DAYS * DAY_MS);

export type SubmitOutcome = CreateRequestOutcome & { emailed?: boolean };

/**
 * A client pressed Delete or Reserve. The request is saved first (it then shows in the dashboard no matter what),
 * then we try to mail it to NOTIFY_EMAIL through Resend. A mail failure is logged and stored as `notified: false`;
 * the client still gets a success, because we do have their request.
 */
export async function submitClientRequest(
  deps: Deps,
  input: { token: string; slug: string; kind: RequestKind; message?: string; name?: string; phone?: string },
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitOutcome> {
  const outcome = await createRequest(deps, input);
  if (!outcome.ok || outcome.duplicate) return outcome;

  const { request, site } = outcome;
  const inbox = notifyInbox();
  if (!inbox || !emailConfigured()) {
    console.warn("[admin] request saved, but no email was sent (NOTIFY_EMAIL / RESEND_API_KEY / MAIL_FROM not all set)", {
      slug: site.slug, kind: request.kind,
    });
    return { ...outcome, emailed: false };
  }
  try {
    const mail = requestEmail({
      kind: request.kind,
      businessName: site.businessName,
      host: site.host,
      adminUrl: `https://app.${deps.rootDomain}/sites/${site.slug}`,
      contactEmail: request.contactEmail,
      name: request.name,
      phone: request.phone,
      message: request.message,
      deleteByIso: request.kind === "delete" ? deleteByDate(request.createdAt).toISOString() : undefined,
    });
    await sendMail({ to: inbox, ...mail, replyTo: request.contactEmail || undefined }, fetchImpl);
    await markRequestNotified(deps, request.id);
    return { ...outcome, emailed: true };
  } catch (error) {
    console.error("[admin] request saved, but the notification email failed", { slug: site.slug, kind: request.kind, error });
    return { ...outcome, emailed: false };
  }
}
