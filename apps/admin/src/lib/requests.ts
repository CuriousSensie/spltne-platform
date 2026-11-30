import { emailConfigured, notifyInbox, requestEmail, sendMail, type MailAttachment } from "./mailer";
import {
  DELETE_WITHIN_HOURS, createRequest, markRequestHandled, markRequestNotified, revokeSiteForDeletion, type CreateRequestOutcome, type Deps,
} from "./services";
import type { RequestKind } from "./types";

const HOUR_MS = 60 * 60 * 1000;

/** The time by which a delete request must be carried out by hand (access has already ended). */
export const deleteByDate = (requestedAt: Date): Date => new Date(requestedAt.getTime() + DELETE_WITHIN_HOURS * HOUR_MS);

export type SubmitOutcome =
  | (CreateRequestOutcome & { emailed?: boolean })
  /** The order email with the client's files could not be sent; the files are not kept, so the client must send again. */
  | { ok: false; reason: "mail_failed" };

/**
 * A client pressed Delete or sent the order form. The request is saved first (it then shows in the dashboard no matter
 * what), then we try to mail it to NOTIFY_EMAIL through Resend. A mail failure is logged and stored as
 * `notified: false`; the client still gets a success, because we do have their request.
 *
 * Exception: attachments are never stored, only mailed. If that mail fails, the request is closed (so the one-open-
 * request rule does not block a retry) and the client is told to send again; otherwise their files would be lost.
 */
export async function submitClientRequest(
  deps: Deps,
  input: {
    token: string; slug: string; kind: RequestKind; message?: string; name?: string; phone?: string; email?: string;
    files?: MailAttachment[];
  },
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitOutcome> {
  const { files = [], ...fields } = input;
  const outcome = await createRequest(deps, { ...fields, attachments: files.map((f) => f.filename) });
  // Delete ends access straight away. Also on a repeat click (idempotent), so a failed first attempt can be retried.
  // A failure propagates: the client must not be told it worked while the password still does.
  if (input.kind === "delete" && outcome.ok) await revokeSiteForDeletion(deps, input.slug);
  if (!outcome.ok || outcome.duplicate) return outcome;

  const { request, site } = outcome;
  const inbox = notifyInbox();
  if (!inbox || !emailConfigured()) {
    // Without mail config the files cannot reach us; that is an operator error (production always has Resend), logged loudly.
    (files.length ? console.error : console.warn)("[admin] request saved, but no email was sent (NOTIFY_EMAIL / RESEND_API_KEY / MAIL_FROM not all set)", {
      slug: site.slug, kind: request.kind, droppedFiles: files.length,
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
      attachments: request.attachments,
      deleteByIso: request.kind === "delete" ? deleteByDate(request.createdAt).toISOString() : undefined,
    });
    await sendMail({ to: inbox, ...mail, replyTo: request.contactEmail || undefined, attachments: files }, fetchImpl);
    await markRequestNotified(deps, request.id);
    return { ...outcome, emailed: true };
  } catch (error) {
    console.error("[admin] request saved, but the notification email failed", { slug: site.slug, kind: request.kind, files: files.length, error });
    if (files.length) {
      await markRequestHandled(deps, request.id, "system (email with the client's files failed; client asked to send again)");
      return { ok: false, reason: "mail_failed" };
    }
    return { ...outcome, emailed: false };
  }
}
