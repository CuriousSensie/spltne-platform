import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { PageHead } from "@/components/PageHead";
import { getContent } from "@/lib/content";
import { quoteHref, ROUTES, SERVICES, serviceHref } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const idx = SERVICES.findIndex((s) => s.slug === slug);
  const t = await getContent();
  const item = t.services.items[idx];
  if (!item) return {};
  return { title: item.metaTitle, description: item.metaDescription };
}

export default async function ServicePage({ params }: { params: Params }) {
  const { slug } = await params;
  const idx = SERVICES.findIndex((s) => s.slug === slug);
  const meta = SERVICES[idx];
  const t = await getContent();
  const item = t.services.items[idx];
  if (!meta || !item) notFound();
  const s = t.services;

  return (
    <>
      <PageHead
        eyebrow={s.eyebrow}
        title={{ before: item.name }}
        lead={item.short}
        homeLabel={t.nav.breadcrumbHome}
        crumbs={[{ href: ROUTES.services, label: t.nav.services }]}
        current={item.name}
        size="l"
      />
      <div className="container">
        <Photo k={meta.photo} alt={item.photoAlt} sizes="(min-width: 1480px) 1380px, 100vw" className="wide-photo" priority reveal />
      </div>

      <div className="container detail">
        <aside className="detail__side">
          <div className="tags">
            {meta.audience.map((a) => (
              <span className="tag" key={a}>
                {a === "dom" ? s.audienceHome : s.audienceBusiness}
              </span>
            ))}
          </div>
          <Link className="btn" href={quoteHref({ storitev: meta.slug })}>
            {s.cta} <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <a className="btn btn--ghost" href={`tel:${t.contact.phoneTel}`}>
            {t.contact.callButton}
          </a>
          <Link className="link" href={ROUTES.services} style={{ width: "fit-content" }}>
            ← {s.back}
          </Link>
        </aside>

        <div>
          <section className="dblock" data-reveal>
            <h2>{s.whatLabel}</h2>
            <p>{item.intro}</p>
          </section>
          <section className="dblock" data-reveal>
            <h2>{s.whenLabel}</h2>
            <p>{item.when}</p>
          </section>
          <section className="dblock" data-reveal>
            <h2>{s.includedLabel}</h2>
            <ul className="checks">
              {item.included.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="note">{s.includedNote}</p>
          </section>
          <section className="dblock" data-reveal>
            <h2>{s.forWhoLabel}</h2>
            <p>{item.forWho}</p>
          </section>
          <section className="dblock" data-reveal>
            <h2>{s.relatedLabel}</h2>
            <nav className="related">
              {meta.related.map((r) => {
                const rm = SERVICES[r];
                const ri = s.items[r];
                if (!rm || !ri) return null;
                return (
                  <Link key={rm.slug} href={serviceHref(rm.slug)}>
                    {ri.name} <span aria-hidden="true">→</span>
                  </Link>
                );
              })}
            </nav>
          </section>
        </div>
      </div>

      <section className="cta on-dark" aria-labelledby="scta-h">
        <div className="container cta__inner">
          <div data-reveal>
            <h2 id="scta-h" className="display t-l">
              {s.ctaTitle}
            </h2>
            <p className="lead" style={{ marginTop: "1.25rem" }}>
              {s.ctaBody}
            </p>
          </div>
          <div className="cta__actions" data-reveal>
            <div className="cta__row">
              <Link className="btn" href={quoteHref({ storitev: meta.slug })}>
                {s.cta}
              </Link>
            </div>
            <a className="cta__phone" href={`tel:${t.contact.phoneTel}`}>
              {t.contact.phoneDisplay}
            </a>
            <p className="cta__promise">{t.cta.promise}</p>
          </div>
        </div>
      </section>
    </>
  );
}
