import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Title } from "./Title";

export function Process({ t }: { t: Content }) {
  const p = t.process;
  return (
    <section className="section section--navy" id={ANCHORS.process} data-section="process" aria-labelledby="process-h">
      <div className="wrap">
        <header className="section__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <Title id="process-h" value={p.title} />
        </header>
        <ol className="steps">
          {p.steps.map((step, i) => (
            <li className="step" key={step.name}>
              <span className="step__n" aria-hidden="true">{i + 1}</span>
              <h3>{step.name}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
