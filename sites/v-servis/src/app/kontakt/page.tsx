import type { Metadata } from "next";
import { MapCard } from "@/components/MapCard";
import { PageHead } from "@/components/PageHead";
import { QuoteForm } from "@/components/QuoteForm";
import { getContent } from "@/lib/content";
import { SERVICES, type Audience } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.contactPage.metaTitle, description: t.contactPage.metaDescription };
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ storitev?: string; kje?: string }>;
}) {
  const [t, q] = await Promise.all([getContent(), searchParams]);
  const c = t.contactPage;
  const initialIdx = SERVICES.findIndex((s) => s.slug === q.storitev);
  const initialWhere: Audience | undefined = q.kje === "dom" || q.kje === "podjetja" ? q.kje : undefined;

  return (
    <>
      <PageHead eyebrow={c.eyebrow} title={c.title} lead={c.lead} homeLabel={t.nav.breadcrumbHome} current={t.nav.contact} />
      <div className="container contact">
        <aside className="cinfo">
          <dl>
            <div>
              <dt>{t.contact.phoneLabel}</dt>
              <dd>
                <a href={`tel:${t.contact.phoneTel}`}>{t.contact.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt>{t.contact.emailLabel}</dt>
              <dd>
                <a href={`mailto:${t.contact.email}`}>{t.contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>{t.contact.addressLabel}</dt>
              <dd>
                {t.contact.company}
                <br />
                {t.contact.street}
                <br />
                {t.contact.city}
              </dd>
            </div>
          </dl>
          <MapCard page={c} contact={t.contact} />
          <p className="print-only">{c.printNote}</p>
        </aside>
        <QuoteForm
          form={t.form}
          contact={t.contact}
          serviceNames={t.services.items.map((i) => i.name)}
          initialService={initialIdx >= 0 ? initialIdx : undefined}
          initialWhere={initialWhere}
        />
      </div>
    </>
  );
}
