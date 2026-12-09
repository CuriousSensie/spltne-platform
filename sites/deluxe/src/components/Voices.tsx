import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Title } from "./Title";

/** Real testimonials, verbatim (spelling and emoji as the company shows them), plus the company's own reference names. */
export function Voices({ t }: { t: Content }) {
  const v = t.voices;
  return (
    <section className="section section--preroof" id={ANCHORS.voices} data-section="voices" aria-labelledby="voices-h">
      <div className="wrap">
        <div className="head head--solo">
          <div>
            <p className="eyebrow">{v.eyebrow}</p>
            <Title id="voices-h" value={v.title} />
          </div>
        </div>

        <div className="voices">
          <figure className="voice voice--main">
            <span className="voice__mark" aria-hidden="true">“</span>
            <blockquote>{v.featured.text}</blockquote>
            <figcaption>
              <strong>{v.featured.by}</strong>
              <span>{v.featured.when}</span>
            </figcaption>
          </figure>
          {v.items.map((q) => (
            <figure key={q.by} className="voice">
              <blockquote>{q.text}</blockquote>
              <figcaption>
                <strong>{q.by}</strong>
                <span>{q.when}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="voices__note">{v.note}</p>

        <div className="refs">
          <p className="refs__label">{v.referencesLabel}</p>
          <ul>
            {v.references.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
