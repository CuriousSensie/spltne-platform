import { markRequestDone } from "@/actions";
import { SubmitButton } from "./submit-button";
import { KIND_LABEL } from "./request-list";
import type { SiteRequest } from "@/lib/types";

const dateTime = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short" });

/** Full requests of one site, with "mark handled", and the manual checklist for a delete request. */
export function SiteRequests({ slug, requests, deleteBy }: { slug: string; requests: SiteRequest[]; deleteBy: (r: SiteRequest) => Date }) {
  if (requests.length === 0) return <p className="mut">No requests from the client yet.</p>;
  return (
    <ul className="reqs full">
      {requests.map((r) => (
        <li key={r.id} data-done={r.status === "handled"}>
          <div className="row">
            <span className="chip req" data-k={r.kind}>{KIND_LABEL[r.kind]}</span>
            <small className="mut">{dateTime.format(r.createdAt)}{r.notified ? "" : " · notification email was not sent"}</small>
            <span className="chip" data-s={r.status === "open" ? "draft" : "live"}>{r.status}</span>
          </div>
          <dl className="facts two">
            <div><dt>Name</dt><dd>{r.name || "-"}</dd></div>
            <div><dt>Phone</dt><dd>{r.phone || "-"}</dd></div>
            <div><dt>Email</dt><dd>{r.contactEmail ? <a href={`mailto:${r.contactEmail}`}>{r.contactEmail}</a> : "-"}</dd></div>
          </dl>
          {r.attachments?.length ? (
            <p className="mut">Attached ({r.attachments.length}, in the notification email only, not stored here): {r.attachments.join(", ")}</p>
          ) : null}
          {(r.kind === "reserve" || r.message) && <p className="msg">{r.message || <span className="mut">No message.</span>}</p>}

          {r.kind === "delete" && r.status === "open" && (
            <div className="confirm-box">
              <p><strong>Access is already revoked. Remove everything by hand by {dateTime.format(deleteBy(r))}:</strong></p>
              <ol className="checklist">
                <li>Run <code>spletne teardown {slug} --yes</code> (deletes the Vercel project and the site folder, blanks the client&apos;s name and email, drops content and requests).</li>
                <li>Check the git history for the client&apos;s logo and photos under <code>sites/{slug}</code>.</li>
                <li>Delete the request emails from the inbox, and any files the client sent you.</li>
                <li>Then mark this request as handled below.</li>
              </ol>
            </div>
          )}
          {r.kind === "reserve" && r.status === "open" && (
            <p className="mut">Review the content (the files are in the notification email), then send the client the order link from &quot;Order&quot; above. It ends at the 59 EUR payment. Then mark as handled.</p>
          )}
          {r.status === "open" && (
            <form action={markRequestDone.bind(null, slug, r.id)}>
              <SubmitButton className="secondary" pendingLabel="Saving…">Mark as handled</SubmitButton>
            </form>
          )}
          {r.handledAt && <small className="mut">Handled {dateTime.format(r.handledAt)} by {r.handledBy}</small>}
        </li>
      ))}
    </ul>
  );
}
