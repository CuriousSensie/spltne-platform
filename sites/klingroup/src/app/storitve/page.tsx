import { notFound } from "next/navigation";
import { HIDDEN_PAGES } from "@/lib/site";
import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHead } from "@/components/PageHead";
import { ServiceRows } from "@/components/ServiceRows";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.servicesIndex.metaTitle, description: t.servicesIndex.metaDescription };
}

export default async function ServicesPage() {
  if (HIDDEN_PAGES) notFound();
  const t = await getContent();
  const p = t.servicesIndex;
  return (
    <>
      <PageHead nav={t.nav} trail={t.nav.services} eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
      <section className="section">
        <div className="container">
          <ServiceRows services={t.services} media={t.media} as="h2" />
        </div>
      </section>
      <CtaBand contact={t.contact} title={t.servicesLabels.ctaTitle} primary={t.servicesLabels.ctaButton} note={t.servicesLabels.ctaNote} />
    </>
  );
}
