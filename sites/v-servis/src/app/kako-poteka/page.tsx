import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHead } from "@/components/PageHead";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.how.metaTitle, description: t.how.metaDescription };
}

export default async function HowPage() {
  const t = await getContent();
  const h = t.how;
  return (
    <>
      <PageHead eyebrow={h.eyebrow} title={h.title} lead={h.lead} homeLabel={t.nav.breadcrumbHome} current={t.nav.process} />

      <section className="section--tight">
        <div className="container">
          <ol className="vsteps">
            {h.steps.map((s, i) => (
              <li className="vstep" key={s.name} data-reveal>
                <span className="vstep__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section surface" aria-labelledby="prep-h">
        <div className="container split">
          <div className="split__label" data-reveal>
            <span className="eyebrow">{h.prepareLabel}</span>
            <h2 id="prep-h" className="display t-m">
              {h.prepareTitle}
            </h2>
            <p className="lead">{h.prepareLead}</p>
          </div>
          <ul className="why" data-reveal>
            {h.prepare.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-label={h.schedulingLabel}>
        <div className="container grid" style={{ rowGap: "6rem" }}>
          <div className="split" style={{ gridColumn: "1 / -1" }}>
            <div className="split__label" data-reveal>
              <span className="eyebrow">{h.schedulingLabel}</span>
              <h2 className="display t-m">{h.schedulingTitle}</h2>
            </div>
            <div className="prose" data-reveal>
              <p style={{ fontSize: "var(--step-1)" }}>{h.scheduling}</p>
            </div>
          </div>
          <div className="split" style={{ gridColumn: "1 / -1" }}>
            <div className="split__label" data-reveal>
              <span className="eyebrow">{h.regularLabel}</span>
              <h2 className="display t-m">{h.regularTitle}</h2>
            </div>
            <div className="prose" data-reveal>
              <p style={{ fontSize: "var(--step-1)" }}>{h.regular}</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand t={t.cta} contact={t.contact} forms={t.form} />
    </>
  );
}
