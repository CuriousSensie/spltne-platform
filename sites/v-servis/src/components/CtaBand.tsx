import Link from "next/link";
import { quoteHref } from "@/lib/site";
import type { Content } from "@/lib/types";
import { Title } from "./Title";

/** Dark closing band: quote shortcut (pre-selects home/business) and click-to-call. */
export function CtaBand({ t, contact, forms }: { t: Content["cta"]; contact: Content["contact"]; forms: Content["form"] }) {
  return (
    <section className="cta on-dark" aria-labelledby="cta-h">
      <div className="container cta__inner">
        <div data-reveal>
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 id="cta-h" className="display t-xl" style={{ fontSize: "var(--step-4)", marginTop: "1.25rem" }}>
            <Title t={t.title} />
          </h2>
          <p className="lead" style={{ marginTop: "1.5rem" }}>
            {t.body}
          </p>
        </div>
        <div className="cta__actions" data-reveal style={{ "--d": "150ms" } as React.CSSProperties}>
          <div className="cta__row">
            <Link className="btn" href={quoteHref({ kje: "dom" })}>
              {forms.whereHome}
            </Link>
            <Link className="btn" href={quoteHref({ kje: "podjetja" })}>
              {forms.whereBusiness}
            </Link>
          </div>
          <a className="cta__phone" href={`tel:${contact.phoneTel}`}>
            {contact.phoneDisplay}
          </a>
          <p className="cta__promise">{t.promise}</p>
        </div>
      </div>
    </section>
  );
}
