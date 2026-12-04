import { markVisitsSeenAction, setVisitInternalAction } from "@/actions";
import { SubmitButton } from "./submit-button";
import type { LoginEvent, VisitRecord } from "@/lib/types";

const when = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Ljubljana" });

const duration = (sec: number): string => {
  if (sec < 5) return "under 5 s";
  if (sec < 60) return `${sec} s`;
  const m = Math.floor(sec / 60);
  return m < 60 ? `${m} min ${sec % 60 ? `${sec % 60} s` : ""}`.trim() : `${Math.floor(m / 60)} h ${m % 60} min`;
};

const ago = (date: Date, now: Date): string => {
  const min = Math.max(0, Math.round((now.getTime() - date.getTime()) / 60_000));
  if (min < 2) return "just now";
  if (min < 90) return `${min} min ago`;
  const h = Math.round(min / 60);
  return h < 36 ? `${h} h ago` : `${Math.round(h / 24)} days ago`;
};

/** When and how the client used their preview: visits (newest first), wrong-password tries, and the "NEW" markers. */
export function SiteVisits({ slug, visits, logins, now }: { slug: string; visits: VisitRecord[]; logins: LoginEvent[]; now: Date }) {
  const real = visits.filter((v) => !v.internal);
  const ours = visits.length - real.length;
  const unseen = real.filter((v) => !v.seen).length;
  const failed = logins.filter((l) => !l.ok);
  const devices = new Set(real.map((v) => v.ipHash)).size;
  const last = real[0];

  if (real.length === 0) {
    return (
      <>
        <p className="mut">Not opened yet.{failed.length > 0 && <> {failed.length} wrong-password {failed.length === 1 ? "try" : "tries"}, last {ago(failed[0]!.at, now)}.</>}</p>
        {ours > 0 && <p className="mut"><small>{ours} of our own {ours === 1 ? "visit is" : "visits are"} hidden.</small></p>}
      </>
    );
  }
  return (
    <div className="stack">
      <p>
        <strong>Opened {real.length}×</strong>
        {devices > 1 && <> on {devices} devices</>}, last {last ? ago(last.lastSeenAt, now) : ""}.
        {unseen > 0 && <> <span className="chip req" data-k="reserve">{unseen} new</span></>}
        {failed.length > 0 && <span className="mut"> {failed.length} wrong-password {failed.length === 1 ? "try" : "tries"}.</span>}
      </p>
      <ul className="reqs full">
        {visits.map((v) => (
          <li key={v.id} data-done={v.internal}>
            <div className="row">
              <strong>{when.format(v.startedAt)}</strong>
              {!v.seen && !v.internal && <span className="chip req" data-k="reserve">New</span>}
              {v.internal && <span className="chip">Ours</span>}
              <small className="mut">{[v.city, v.country].filter(Boolean).join(", ") || "location unknown"} · {v.device}, {v.browser}</small>
            </div>
            <dl className="facts two">
              <div><dt>Pages loaded</dt><dd>{v.pageviews}</dd></div>
              <div><dt>Time on page</dt><dd>{v.activeSec ? duration(v.activeSec) : "-"}</dd></div>
              <div><dt>Scrolled</dt><dd>{v.maxScroll ? `${v.maxScroll}%` : "-"}</dd></div>
              <div><dt>Tapped</dt><dd>{v.taps.phone + v.taps.email + v.taps.cta === 0 ? "-" : [v.taps.phone && `phone ${v.taps.phone}×`, v.taps.email && `email ${v.taps.email}×`, v.taps.cta && `button ${v.taps.cta}×`].filter(Boolean).join(", ")}</dd></div>
            </dl>
            <form action={setVisitInternalAction.bind(null, slug, v.id, !v.internal)}>
              <SubmitButton className="ghost" pendingLabel="Saving…">{v.internal ? "Not ours" : "This was us"}</SubmitButton>
            </form>
          </li>
        ))}
      </ul>
      {unseen > 0 && (
        <form action={markVisitsSeenAction.bind(null, slug)}>
          <SubmitButton className="secondary" pendingLabel="Saving…">Mark all as seen</SubmitButton>
        </form>
      )}
    </div>
  );
}
