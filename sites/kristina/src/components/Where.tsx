import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Title } from "./Title";

/** Where we work / about: Maribor, base address, since 2008. Facts are tiles of the grid motif. */
export function Where({ t }: { t: Content }) {
  const a = t.where;
  return (
    <section className="section section--tile" id={ANCHORS.where} data-section="where" aria-labelledby="where-h">
      <div className="wrap where">
        <div className="where__copy">
          <p className="eyebrow">{a.eyebrow}</p>
          <Title id="where-h" value={a.title} />
          <p className="lead">{a.body}</p>
          <p className="where__areas">
            <span>{a.areasLabel}</span>
            {a.areas.map((p) => (
              <strong key={p}>{p}</strong>
            ))}
          </p>
        </div>
        <dl className="facttiles">
          {a.facts.map((f) => (
            <div key={f.label} className="facttile">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
