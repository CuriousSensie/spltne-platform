import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHead } from "@/components/PageHead";
import { ServiceIndex } from "@/components/ServiceIndex";
import { getContent } from "@/lib/content";
import { ROUTES, SERVICES } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.services.metaTitle, description: t.services.metaDescription };
}

export default async function ServicesPage({ searchParams }: { searchParams: Promise<{ za?: string }> }) {
  const [t, { za }] = await Promise.all([getContent(), searchParams]);
  const s = t.services;
  const filter = za === "dom" || za === "podjetja" ? za : undefined;
  const show = SERVICES.flatMap((m, i) => (!filter || m.audience.includes(filter) ? [i] : []));
  const tabs = [
    { key: undefined, href: ROUTES.services, label: s.filterAll },
    { key: "dom", href: `${ROUTES.services}?za=dom`, label: s.filterHome },
    { key: "podjetja", href: `${ROUTES.services}?za=podjetja`, label: s.filterBusiness },
  ] as const;

  return (
    <>
      <PageHead eyebrow={s.eyebrow} title={s.title} lead={s.lead} homeLabel={t.nav.breadcrumbHome} current={t.nav.services} />
      <section className="section--tight" style={{ paddingBottom: "var(--space-l)" }}>
        <div className="container">
          <nav className="filter" aria-label={s.filterLabel}>
            {tabs.map((tab) => (
              <Link key={tab.href} href={tab.href} aria-current={tab.key === filter ? "true" : undefined} scroll={false}>
                {tab.label}
              </Link>
            ))}
          </nav>
          <ServiceIndex key={filter ?? "all"} items={s.items} show={show} openLabel={s.open} />
        </div>
      </section>
      <CtaBand t={t.cta} contact={t.contact} forms={t.form} />
    </>
  );
}
