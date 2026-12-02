import { rv } from "@/lib/reveal";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

/** Native details/summary: keyboard support and open/close come from the browser, nothing animates height. */
export function Faq({ faq }: { faq: Content["faq"] }) {
  return (
    <section id={ANCHORS.faq} className="faq section" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <header className="faq__head" {...rv()}>
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="faq-title" className="h2">
            {faq.title}
          </h2>
          <p className="lead">{faq.intro}</p>
        </header>
        <div className="faq__list">
          {faq.items.map((item, i) => (
            <details key={item.q} className="qa" open={i === 0}>
              <summary>
                <span>{item.q}</span>
                <span className="qa__plus" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
