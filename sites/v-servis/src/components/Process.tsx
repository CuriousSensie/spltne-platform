import Link from "next/link";
import { ROUTES } from "@/lib/site";
import type { Content } from "@/lib/types";
import { Title } from "./Title";

/** Steps with oversized numerals; a hairline draws across each step as it enters. */
export function Process({ t }: { t: Content["process"] }) {
  return (
    <section className="section surface" aria-labelledby="process-h">
      <div className="container">
        <div className="process__head" data-reveal>
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 id="process-h" className="display t-l">
            <Title t={t.title} />
          </h2>
        </div>
        <ol className="steps" style={{ "--n": t.steps.length } as React.CSSProperties}>
          {t.steps.map((s, i) => (
            <li key={s.name} className="step" data-reveal style={{ "--d": `${i * 220}ms` } as React.CSSProperties}>
              <div className="step__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="step__name">{s.name}</h3>
              <p className="step__body">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="process__foot">
          <p className="process__note">{t.note}</p>
          <Link href={ROUTES.process} className="btn btn--ghost">
            {t.link} <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
