import { notFound } from "next/navigation";
import { HIDDEN_PAGES } from "@/lib/site";
import type { Metadata } from "next";
import { OgledForm } from "@/components/OgledForm";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { ReferenceMap } from "@/components/ReferenceMap";
import { getContent } from "@/lib/content";
import { formDelivery } from "@/lib/delivery";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.contactPage.metaTitle, description: t.contactPage.metaDescription };
}

export default async function ContactPage() {
  if (HIDDEN_PAGES) notFound();
  const t = await getContent();
  const { contactPage: p, contact: c, brand } = t;
  return (
    <>
      <PageHead nav={t.nav} trail={t.nav.contact} eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
      <section className="section--tight" style={{ paddingBlock: "var(--sp-5) var(--sp-6)" }}>
        <div className="container grid12" style={{ rowGap: "4rem" }}>
          <div className="contact__form" id="ogled">
            <OgledForm form={t.form} contact={c} delivery={formDelivery()} />
          </div>
          <aside className="contact__side" aria-labelledby="direct-title">
            <Photo name="lobby" alt={t.media.lobby} ratio="4 / 3" sizes="(min-width: 1000px) 30vw, 92vw" position="50% 55%" />
            <div style={{ height: "2rem" }} />
            <h2 id="direct-title" className="eyebrow">
              {p.directTitle}
            </h2>
            <dl className="contact__list">
              <div>
                <dt className="small">{c.addressLabel}</dt>
                <dd>
                  {brand.legalName}
                  <br />
                  {c.street}
                  <br />
                  {c.city}
                </dd>
              </div>
              <div>
                <dt className="small">{c.phoneLabel}</dt>
                <dd>
                  <a href={`tel:${c.phoneTel}`}>{c.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt className="small">{c.emailLabel}</dt>
                <dd>
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                </dd>
              </div>
              <div>
                <dt className="small">{c.directorRole}</dt>
                <dd>{c.director}</dd>
              </div>
            </dl>
            <h2 className="eyebrow" style={{ marginTop: "3rem" }}>
              {p.mapTitle}
            </h2>
            <div style={{ marginTop: "1rem" }}>
              <ReferenceMap pins={[{ name: "Ravne na Koroškem", count: 1, names: [] }]} aria={p.mapAria} clientsAt="" hrefBase="" showTip={false} showLabels={false} hq="Ravne na Koroškem" />
            </div>
            <p className="small" style={{ marginTop: "0.75rem" }}>
              {p.mapNote}
            </p>
            <p style={{ marginTop: "1rem" }}>
              <a className="link-arrow" href={c.mapUrl} target="_blank" rel="noopener noreferrer">
                {p.mapLink} →
              </a>
            </p>
            <p className="print-only small">{p.printNote}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
