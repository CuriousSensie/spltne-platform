import { Eyebrow } from "@/components/Eyebrow";
import { Title } from "@/components/Title";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

/** Native <details>: works without JavaScript and by keyboard. All items start closed. */
export function Faq({ t }: { t: Content["faq"] }) {
  return (
    <section id={ANCHORS.faq} className="section section--paper" data-surface="paper" aria-labelledby="faq-title">
      <div className="container faq">
        <div className="faq__head">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="h2" data-reveal>
            <Title t={t.title} />
          </h2>
        </div>
        <div className="faq__list" data-reveal>
          {t.items.map((item) => (
            <details key={item.q} className="faq__item">
              <summary>
                <span className="faq__q">{item.q}</span>
                <span className="faq__plus" aria-hidden="true" />
              </summary>
              <p className="faq__a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
