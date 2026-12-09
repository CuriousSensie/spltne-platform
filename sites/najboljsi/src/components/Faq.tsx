import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Sparkle } from "./Icons";
import { Title } from "./Title";

/** FAQ: native <details>, works without JavaScript. */
export function Faq({ t }: { t: Content }) {
  const f = t.faq;
  return (
    <section className="section section--white" id={ANCHORS.faq} data-section="faq" aria-labelledby="faq-h">
      <div className="wrap faq">
        <div className="faq__head">
          <p className="eyebrow">{f.eyebrow}</p>
          <Title id="faq-h" value={f.title} />
          <div className="faq__stars" aria-hidden="true">
            <Sparkle />
            <Sparkle />
            <Sparkle />
          </div>
        </div>
        <div className="faq__list">
          {f.items.map((x, i) => (
            <details key={x.q} className="qa" open={i === 0}>
              <summary>{x.q}</summary>
              <p>{x.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
