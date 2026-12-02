import type { CSSProperties } from "react";
import { Button } from "@/components/Button";
import { SectionHead } from "@/components/SectionHead";
import { mailto } from "@/lib/mail";
import type { Content } from "@/lib/types";

/** Door-mat pattern: a dense hairline grid of loops, drawn in SVG. Decorative. */
function MatBand() {
  return (
    <svg className="mat" aria-hidden="true" focusable="false" preserveAspectRatio="none" width="100%" height="100%">
      <defs>
        <pattern id="mat-loops" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2.2" />
          <circle cx="9" cy="9" r="2.2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mat-loops)" />
    </svg>
  );
}

export function Equipment({ t }: { t: Content }) {
  const { oprema, contact, contactForm } = t;
  const brands = oprema.brands.items;
  return (
    <section id="oprema" className="s s--white oprema" aria-labelledby="oprema-title">
      <div className="container">
        <SectionHead id="oprema-title" eyebrow={oprema.eyebrow} title={oprema.title} lead={oprema.lead} />
        <div className="oprema__grid">
          {oprema.items.map((item, i) => (
            <article key={item.name} className="oprema__item rv" style={{ "--d": `${i * 80}ms` } as CSSProperties}>
              <h3 className="h3">{item.name}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="oprema__mat" aria-hidden="true">
          <MatBand />
        </div>
        {brands.length > 0 ? (
          <div className="oprema__brands">
            <h3 className="h3">{oprema.brands.title}</h3>
            <ul className="names" role="list">
              {brands.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="oprema__cta">
          <Button href={mailto(contact.email, contactForm.mailSubjectEquipment)} variant="primary" icon="arrow">
            {oprema.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
