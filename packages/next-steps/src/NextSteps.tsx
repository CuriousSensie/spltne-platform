import { Beacon } from "./Beacon";
import { copy, daysBadge, STUDIO_EMAIL, STUDIO_SITE } from "./copy";
import { changesFormUrl, daysLeft, fetchPreviewStatus, type NextStepsOptions } from "./client";
import { DeleteAction, OrderAction, type SubmitAction } from "./Dialogs";
import { FONT_VARIABLES } from "./fonts";
import { Shader } from "./Shader";
import { OCEAN, STREAKS } from "./shader-source";
import { STYLES } from "./styles";

export interface NextStepsProps {
  options: NextStepsOptions;
  /** The site's server action that forwards to `postRequest` (so the token stays on the server). */
  submit: SubmitAction;
  /** Our marketing site, where the changes form lives. */
  studioSite?: string;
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
 * The same closing section on every preview, under the footer, built like the call to action of our own homepage:
 * a big heading on the left; on the right what happens next, one main action (reserve) and a quiet way out (delete).
 * Not part of the client's design.
 */
export async function NextSteps({ options, submit, studioSite = STUDIO_SITE }: NextStepsProps) {
  const status = await fetchPreviewStatus(options);
  const days = status ? daysLeft(status.expiresAt) : null;
  const open = new Set(status?.openRequests ?? []);
  const formUrl = changesFormUrl(studioSite, status?.host ?? null);

  return (
    <section id="naslednji-koraki" className={`spl-next ${FONT_VARIABLES}`} aria-labelledby="spl-next-h">
      <style>{STYLES}</style>
      <Beacon />
      {/* The marketing site's streaks shader, as on the homepage call to action; the CSS beneath is its fallback. */}
      <Shader frag={STREAKS} palette={OCEAN} speed={0.7} scale={0.6} />
      <div className="spl-wrap">
        <div className="spl-main">
          <div className="spl-left">
            <p className="spl-label"><Lock />{copy.label}</p>
            <h2 className="spl-h2" id="spl-next-h">
              {copy.title.before}
              {"em" in copy.title && <em>{String(copy.title.em)}</em>}
            </h2>
            <p className="spl-lead">{copy.lead}</p>
            {days !== null && (
              <p className="spl-badge" data-warn={days <= 3}>
                <span className="spl-dot" aria-hidden="true" />
                <span className="spl-sr">{copy.badgeAria}: </span>{daysBadge(days)}
              </p>
            )}
          </div>

          <div className="spl-right">
            <div>
              <p className="spl-label spl-label--quiet">{copy.stepsLabel}</p>
              <ol className="spl-steps">
                {copy.reserve.steps.map((s) => (
                  <li key={s.title}>
                    <div>
                      <strong>{s.title}</strong>
                      <span>{s.text}</span>
                      {"included" in s && (
                        <p className="spl-included">
                          <b>{s.included.title}</b>
                          <span>{s.included.text}</span>
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="spl-primary">
              <OrderAction
                submit={submit}
                materialsSent={open.has("reserve")}
                confirmed={status?.orderConfirmed ?? false}
                formUrl={formUrl}
                email={status?.contactEmail ?? ""}
                company={status?.businessName ?? ""}
              />
              <p className="spl-more">
                {copy.common.more.text}
                <a href={studioSite} target="_blank" rel="noreferrer">{copy.common.more.link}<span aria-hidden="true"> ↗</span></a>
              </p>
            </div>
          </div>
        </div>

        <div className="spl-exit">
          <div className="spl-exit-copy">
            <p className="spl-exit-title">{copy.delete.access}</p>
            <p className="spl-exit-text">{copy.delete.body(days)} {copy.delete.hint}</p>
          </div>
          <div className="spl-exit-action">
            <DeleteAction submit={submit} alreadySent={open.has("delete")} />
          </div>
        </div>

        <p className="spl-foot">{copy.common.contact} <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>.</p>
      </div>
    </section>
  );
}
