import { copy, daysBadge, STUDIO_EMAIL, STUDIO_SITE } from "./copy";
import { daysLeft, fetchPreviewStatus, orderFormUrl, type NextStepsOptions } from "./client";
import { DeleteAction, type SubmitAction } from "./Dialogs";
import { FONT_VARIABLES } from "./fonts";
import { Shader } from "./Shader";
import { OCEAN, STREAKS } from "./shader-source";
import { STYLES } from "./styles";

export interface NextStepsProps {
  options: NextStepsOptions;
  /** The site's server action that forwards to `postRequest` (so the token stays on the server). */
  submit: SubmitAction;
  /** Our marketing site, where the order form lives. */
  studioSite?: string;
}

const icon = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Lock() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" strokeWidth={1.5} {...icon}>
      <rect x="3" y="7" width="10" height="7" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
    </svg>
  );
}

function Arrow() {
  return (
    <span className="spl-arrow" aria-hidden="true">
      <svg viewBox="0 0 16 16" strokeWidth={1.6} {...icon}>
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </span>
  );
}

/**
 * The closing section on every preview, under the footer, exactly one screen tall. Left: what this is, how long it is
 * there, and the one button. Right: the offer (two steps with their prices, the total, what is included). Below, a
 * hairline and a quiet way out. Ours, not the client's design.
 */
export async function NextSteps({ options, submit, studioSite = STUDIO_SITE }: NextStepsProps) {
  const status = await fetchPreviewStatus(options);
  const days = status ? daysLeft(status.expiresAt) : null;
  const open = new Set(status?.openRequests ?? []);
  const formUrl = orderFormUrl(studioSite, status?.host ?? null);

  return (
    <section id="naslednji-koraki" className={`spl-next ${FONT_VARIABLES}`} aria-labelledby="spl-next-h">
      <style>{STYLES}</style>
      {/* The marketing site's streaks shader; the CSS beneath is its fallback. */}
      <Shader frag={STREAKS} palette={OCEAN} speed={0.7} scale={0.6} />
      <div className="spl-wrap">
        <div className="spl-main">
          <div className="spl-left">
            <p className="spl-label"><Lock />{copy.label}</p>
            <h2 className="spl-h2" id="spl-next-h">
              {copy.title.before}
              <em>{copy.title.em}</em>
            </h2>
            <p className="spl-lead">{copy.lead}</p>
            {days !== null && (
              <p className="spl-badge" data-warn={days <= 3}>
                <span className="spl-dot" aria-hidden="true" />
                <span className="spl-sr">{copy.badgeAria}: </span>{daysBadge(days)}
              </p>
            )}
            <a className="spl-btn spl-btn--go" href={formUrl} target="_blank" rel="noreferrer">{copy.button}<Arrow /></a>
          </div>

          <div className="spl-right">
            <p className="spl-label spl-label--quiet">{copy.offer.label}</p>
            <ol className="spl-steps">
              {copy.offer.steps.map((step) => (
                <li key={step.title}>
                  <div>
                    <strong>{step.title}</strong>
                    <span>{step.text}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="spl-sum"><span>{copy.offer.total.label}</span><strong>{copy.offer.total.value}</strong></p>
            <div className="spl-included">
              <p className="spl-label spl-label--quiet">{copy.offer.includedLabel}</p>
              <ul>{copy.offer.included.map((item) => <li key={item}>{item}</li>)}</ul>
              <p className="spl-excluded">{copy.offer.excluded}</p>
            </div>
          </div>
        </div>

        <div className="spl-exit">
          <div className="spl-exit-copy">
            <p className="spl-exit-title">{copy.exit.title}</p>
            <p className="spl-exit-text">{copy.exit.body(status?.previewDays ?? null)}</p>
          </div>
          <div className="spl-exit-action">
            <DeleteAction submit={submit} alreadySent={open.has("delete")} />
            <p className="spl-foot">{copy.common.contact} <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}
