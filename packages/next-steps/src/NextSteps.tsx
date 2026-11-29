import { copy, daysLine, STUDIO_EMAIL, STUDIO_SITE } from "./copy";
import { daysLeft, fetchPreviewStatus, orderFormUrl, type NextStepsOptions } from "./client";
import { DeleteAction, type SubmitAction } from "./Dialogs";
import { FONT_VARIABLES } from "./fonts";
import { STYLES } from "./styles";

export interface NextStepsProps {
  options: NextStepsOptions;
  /** The site's server action that forwards to `postRequest` (so the token stays on the server). */
  submit: SubmitAction;
  /** Our marketing site, where the order form lives. */
  studioSite?: string;
}

function Arrow() {
  return (
    <span className="spl-arrow" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </span>
  );
}

/**
 * The closing section on every preview, under the footer, exactly one screen tall. One idea: the prospect has seen their
 * own site, and ordering is one step. A plain heading, the two prices, one button, and a quiet way out. Ours, not the
 * client's design: one typeface, no imagery.
 */
export async function NextSteps({ options, submit, studioSite = STUDIO_SITE }: NextStepsProps) {
  const status = await fetchPreviewStatus(options);
  const days = status ? daysLeft(status.expiresAt) : null;
  const open = new Set(status?.openRequests ?? []);
  const formUrl = orderFormUrl(studioSite, status?.host ?? null);

  return (
    <section id="naslednji-koraki" className={`spl-next ${FONT_VARIABLES}`} aria-labelledby="spl-next-h">
      <style>{STYLES}</style>
      <div className="spl-main">
        <div className="spl-left">
          <h2 className="spl-h2" id="spl-next-h">{copy.title}</h2>
          <p className="spl-lead">
            {copy.lead}
            {days !== null && <> <strong>{daysLine(days)}</strong></>}
          </p>
        </div>

        <div className="spl-right">
          <ul className="spl-offer">
            {copy.offer.map((row) => (
              <li key={row.price}>
                <span className="spl-price">{row.price}</span>
                <span className="spl-what">{row.text}</span>
              </li>
            ))}
          </ul>

          <div className="spl-deal">
            <a className="spl-btn" href={formUrl} target="_blank" rel="noreferrer">{copy.button}<Arrow /></a>
            <div className="spl-deal-note">
              <strong>{copy.total}</strong>
              <span>{copy.included}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="spl-exit">
        <p className="spl-exit-text">{copy.exit.body(status?.previewDays ?? null)}</p>
        <DeleteAction submit={submit} alreadySent={open.has("delete")} />
        <a className="spl-mail" href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
      </div>
    </section>
  );
}
