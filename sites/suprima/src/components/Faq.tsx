import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { PlusIcon } from "./Icons";
import { Title } from "./Title";

/** FAQ: the buyer's objections, answered only with facts the company has stated. */
export function Faq({ t }: { t: Content }) {
  const f = t.faq;
  return (
    <section className="section" id={ANCHORS.faq} data-section="faq" aria-labelledby="faq-h">
      <div className="wrap faq">
        <div className="faq__head">
          <p className="eyebrow">{f.eyebrow}</p>
          <Title id="faq-h" value={f.title} />
        </div>
        <div className="faq__list">
          {f.items.map((item) => (
            <details key={item.q}>
              <summary>
                <span>{item.q}</span>
                <PlusIcon />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
