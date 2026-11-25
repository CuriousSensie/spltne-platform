import type { Content } from "@/lib/types";
import { Title } from "./Title";

export function Faq({ t }: { t: Content["faq"] }) {
  return (
    <section className="section faq" aria-labelledby="faq-h">
      <div className="container faq__layout">
        <div className="faq__head" data-reveal>
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 id="faq-h" className="display t-l">
            <Title t={t.title} />
          </h2>
          <p className="lead">{t.intro}</p>
        </div>
        <div className="faq__list" data-reveal>
          {t.items.map((it) => (
            <details key={it.q}>
              <summary>{it.q}</summary>
              <p className="faq__a">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
