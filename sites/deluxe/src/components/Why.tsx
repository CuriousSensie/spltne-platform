import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Roof, Sparkle } from "./Icons";
import { Title } from "./Title";

/** Why Deluxe and not the alternatives: bigger firm, doing it yourself, an in-house cleaner, a self-organised general clean. */
export function Why({ t }: { t: Content }) {
  const w = t.why;
  return (
    <section className="section" id={ANCHORS.why} data-section="why" aria-labelledby="why-h">
      <div className="wrap why">
        <div className="why__intro">
          <p className="eyebrow">{w.eyebrow}</p>
          <Title id="why-h" value={w.title} />
          <p className="lead">{w.lead}</p>
          <Roof className="why__roof" />
        </div>
        <ol className="rows">
          {w.rows.map((r, i) => (
            <li key={r.alt} className="row">
              <span className="row__no" aria-hidden="true">
                <Sparkle className="row__star" />
              </span>
              <div>
                <h3 className="row__alt">
                  <span>{w.insteadLabel}</span> {r.alt}
                </h3>
                <p className="row__body">{r.body}</p>
              </div>
              <span className="row__idx" aria-hidden="true">{i + 1}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
