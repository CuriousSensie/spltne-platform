import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Title } from "./Title";

export function Faq({ t }: { t: Content }) {
  const f = t.faq;
  return (
    <section className="section" id={ANCHORS.faq} data-section="faq" aria-labelledby="faq-h">
      <div className="wrap faq">
        <header className="faq__head">
          <p className="eyebrow">{f.eyebrow}</p>
          <Title id="faq-h" value={f.title} />
        </header>
        <div className="faq__list">
          {f.items.map((item) => (
            <details className="qa" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
