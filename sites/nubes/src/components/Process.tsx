import type { Content } from "@/lib/types";
import { Confetti } from "./Confetti";
import { Title } from "./Title";

/** Real process (their wording, shortened) and a time ruler: our work vs. drying. */
export function Process({ t }: { t: Content }) {
  const p = t.process;
  return (
    <section className="section section--ocean" data-section="process" aria-labelledby="process-h">
      <Confetti set="band" />
      <div className="wrap">
        <div className="head head--solo">
          <div>
            <p className="eyebrow">{p.eyebrow}</p>
            <Title id="process-h" value={p.title} />
          </div>
        </div>
        <ol className="steps">
          {p.steps.map((s, i) => (
            <li key={s.name} className="step">
              <span className={`step__no step__no--${["grape", "leaf", "tang", "sky"][i % 4]}`}>{i + 1}</span>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="ruler">
          <p className="ruler__title">{p.rulerTitle}</p>
          <div className="ruler__bar" aria-hidden="true">
            <span className="ruler__work" />
            <span className="ruler__dry" />
          </div>
          <dl className="ruler__legend">
            <div>
              <dt><i className="cf cf--tang" aria-hidden="true" />{p.workLabel}</dt>
              <dd>{p.workValue}</dd>
            </div>
            <div>
              <dt><i className="cf cf--sky" aria-hidden="true" />{p.dryLabel}</dt>
              <dd>{p.dryValue}</dd>
            </div>
          </dl>
          <p className="ruler__note">{p.rulerNote}</p>
        </div>
      </div>
    </section>
  );
}
