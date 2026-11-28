import type { Content } from "@/lib/types";
import { Title } from "./Title";

/** Dark closing band: the phone number (tap to call) and the e-mail. There is no contact form in this preview. */
export function CtaBand({ t, contact }: { t: Content["cta"]; contact: Content["contact"] }) {
  return (
    <section id="kontakt" className="cta on-dark" aria-labelledby="cta-h">
      <div className="container cta__inner">
        <div data-reveal>
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 id="cta-h" className="display t-l" style={{ marginTop: "1.25rem" }}>
            <Title t={t.title} />
          </h2>
          <p className="lead" style={{ marginTop: "1.5rem" }}>
            {t.body}
          </p>
        </div>
        <div className="cta__actions" data-reveal style={{ "--d": "150ms" } as React.CSSProperties}>
          <a className="cta__phone" href={`tel:${contact.phoneTel}`}>
            {contact.phoneDisplay}
          </a>
          <a className="cta__mail" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <p className="cta__promise">{t.promise}</p>
        </div>
      </div>
    </section>
  );
}
