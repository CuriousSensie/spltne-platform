import { notFound } from "next/navigation";
import { HIDDEN_PAGES } from "@/lib/site";
import type { Metadata } from "next";
import { ApplyForm } from "@/components/ApplyForm";
import { JobCard } from "@/components/JobCard";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { Title } from "@/components/Title";
import { jobs } from "@/data/jobs";
import { getContent } from "@/lib/content";
import { formDelivery } from "@/lib/delivery";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.careersPage.metaTitle, description: t.careersPage.metaDescription };
}

export default async function CareersPage() {
  if (HIDDEN_PAGES) notFound();
  const t = await getContent();
  const p = t.careersPage;
  return (
    <>
      <PageHead nav={t.nav} trail={t.nav.careers} eyebrow={p.eyebrow} title={p.title} lead={p.lead} />

      <section className="section" aria-labelledby="why-title">
        <div className="container split">
          <Photo name="office" alt={t.media.office} ratio="4 / 5" sizes="(min-width: 960px) 38vw, 92vw" position="30% 50%" />
          <div>
            <h2 id="why-title" className="display t-h1 rv">
              <Title value={p.whyTitle} />
            </h2>
            <div className="values" style={{ gridTemplateColumns: "1fr", marginTop: "2.5rem", gap: "1.75rem" }}>
              {p.why.map((w) => (
                <article key={w.name} className="values__item rv">
                  <h3 className="display t-h3">{w.name}</h3>
                  <p className="prose">{w.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section surface" aria-labelledby="seek-title">
        <div className="container grid12" style={{ rowGap: "2rem" }}>
          <h2 id="seek-title" className="display t-h2 rv" style={{ gridColumn: "1 / -1" }}>
            <Title value={p.seekTitle} />
          </h2>
          <ul className="facts rv" style={{ gridColumn: "1 / -1", marginTop: 0 }}>
            {p.seek.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="open-title">
        <div className="container grid12" style={{ rowGap: "3rem" }}>
          <div style={{ gridColumn: "1 / -1" }}>
            <h2 id="open-title" className="display t-h2 rv">
              <Title value={p.openTitle} />
            </h2>
            {jobs.length ? (
              <div className="tiles" style={{ marginTop: "2rem" }}>
                {jobs.map((j) => (
                  <JobCard key={j.id} job={j} requirements={p.requirements} benefits={p.benefits} apply={p.apply} applyHref="#prijava" />
                ))}
              </div>
            ) : (
              <div className="empty" style={{ marginTop: "2rem", maxWidth: "46rem" }}>
                <h3 className="display t-h3">{p.emptyTitle}</h3>
                <p className="prose" style={{ marginTop: "0.75rem" }}>
                  {p.emptyBody}
                </p>
              </div>
            )}
          </div>
          <div style={{ gridColumn: "1 / -1", maxWidth: "46rem" }}>
            <ApplyForm form={t.form} apply={t.apply} contact={t.contact} delivery={formDelivery()} />
          </div>
        </div>
      </section>
    </>
  );
}
