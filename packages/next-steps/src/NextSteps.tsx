import { copy, STUDIO_EMAIL, STUDIO_SITE } from "./copy";
import { changesFormUrl, daysLeft, fetchPreviewStatus, type NextStepsOptions } from "./client";
import { DeleteAction, ReserveAction, type SubmitAction } from "./Dialogs";
import { daysBadge } from "./copy";
import { FONT_VARIABLES } from "./fonts";
import { STYLES } from "./styles";

export interface NextStepsProps {
  options: NextStepsOptions;
  /** The site's server action that forwards to `postRequest` (so the token stays on the server). */
  submit: SubmitAction;
  /** Our marketing site, where the changes form lives. */
  studioSite?: string;
}

function Title({ t }: { t: { before: string; em: string } }) {
  return (
    <>
      {t.before}
      <em>{t.em}</em>
    </>
  );
}

function Lock() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="10" height="7" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
    </svg>
  );
}

/**
 * The same block on every preview, under the footer: how the preview works, and the two next steps
 * (delete it, or reserve it and finish it with us). Not part of the client's design.
 */
export async function NextSteps({ options, submit, studioSite = STUDIO_SITE }: NextStepsProps) {
  const status = await fetchPreviewStatus(options);
  const days = status ? daysLeft(status.expiresAt) : null;
  const open = new Set(status?.openRequests ?? []);
  const formUrl = changesFormUrl(studioSite, status?.host ?? null);

  return (
    <section id="naslednji-koraki" className={`spl-next ${FONT_VARIABLES}`} aria-label={copy.sectionAria}>
      <style>{STYLES}</style>
      <div className="spl-wrap">
        <div className="spl-head">
          <p className="spl-label"><Lock />{copy.label}</p>
          {days !== null && (
            <p className="spl-badge" data-warn={days <= 3} aria-label={`${copy.badgeAria}: ${daysBadge(days)}`}>{daysBadge(days)}</p>
          )}
        </div>

        <div className="spl-grid">
          <article className="spl-card" aria-labelledby="spl-delete-h">
            <p className="spl-eyebrow">{copy.delete.access}</p>
            <h2 className="spl-title" id="spl-delete-h"><Title t={copy.delete.title} /></h2>
            <p className="spl-text">{copy.delete.body(days)}</p>
            <div className="spl-actions">
              <DeleteAction submit={submit} alreadySent={open.has("delete")} />
            </div>
          </article>

          <article className="spl-card spl-card--go" aria-labelledby="spl-reserve-h">
            <p className="spl-eyebrow">{copy.reserve.intro}</p>
            <h2 className="spl-title" id="spl-reserve-h"><Title t={copy.reserve.title} /></h2>
            <ol className="spl-steps">
              {copy.reserve.steps.map((s) => (
                <li key={s.title}>
                  <div>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="spl-actions">
              <ReserveAction submit={submit} alreadySent={open.has("reserve")} formUrl={formUrl} />
            </div>
          </article>
        </div>

        <p className="spl-foot">{copy.common.contact} <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>.</p>
      </div>
    </section>
  );
}
