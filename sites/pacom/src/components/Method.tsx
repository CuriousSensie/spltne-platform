import { Icon } from "@/components/Icon";
import { PayCallout } from "@/components/PayCallout";
import { Signature } from "@/components/Signature";
import { Title } from "@/components/Title";
import { rv } from "@/lib/reveal";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

/** Five steps as a ledger: numeral in a ruled square, a ballpoint tick and a connecting rule that draw as each step enters. */
export function Method({ method }: { method: Content["method"] }) {
  const last = method.steps.length - 1;
  return (
    <section id={ANCHORS.method} className="method section" aria-labelledby="method-title">
      <div className="wrap method__grid">
        <div className="method__aside">
          <header {...rv()}>
            <p className="eyebrow">{method.eyebrow}</p>
            <h2 id="method-title" className="h2">
              <Title value={method.title} />
            </h2>
            <p className="lead">{method.intro}</p>
          </header>
          <PayCallout pay={method.pay} className="pay--aside" />
        </div>
        <ol className="steps">
          {method.steps.map((step, i) => (
            <li key={step.name} className="step" data-last={i === last} {...rv()}>
              <span className="step__sq" aria-hidden="true">
                <span className="step__num">{i + 1}</span>
                <span className="step__tick">
                  <Icon name="tick" size={14} />
                </span>
              </span>
              <div className="step__body">
                <h3 className="h3">{step.name}</h3>
                <p>{step.body}</p>
                {i === last ? <Signature className="step__sig" /> : null}
              </div>
            </li>
          ))}
        </ol>
        <PayCallout pay={method.pay} className="pay--after" />
      </div>
    </section>
  );
}
