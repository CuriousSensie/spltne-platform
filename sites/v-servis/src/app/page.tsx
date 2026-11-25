import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { GlassWipe } from "@/components/GlassWipe";
import { Photo } from "@/components/Photo";
import { Process } from "@/components/Process";
import { ServiceIndex } from "@/components/ServiceIndex";
import { Title } from "@/components/Title";
import { getContent } from "@/lib/content";
import { quoteHref, ROUTES, SERVICES } from "@/lib/site";

export default async function HomePage() {
  const t = await getContent();
  const all = SERVICES.map((_, i) => i);

  return (
    <>
      <section className="hero" aria-labelledby="hero-h">
        <div className="container grid hero__grid">
          <div className="hero__text">
            <span className="eyebrow">{t.hero.eyebrow}</span>
            <h1 id="hero-h" className="display t-xl hero__title">
              <Title t={t.hero.title} />
            </h1>
            <p className="lead">{t.hero.sub}</p>
            <div className="hero__actions">
              <Link className="btn" href={quoteHref()}>
                {t.hero.cta} <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <a className="btn btn--ghost" href={`tel:${t.contact.phoneTel}`}>
                {t.contact.callButton}
              </a>
            </div>
            <p className="hero__since">{t.brand.since}</p>
          </div>
          <div className="hero__media">
            <GlassWipe photo={t.hero.photo} labels={t.hero} />
            <p className="hero__caption">{t.hero.caption}</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="manifesto-h">
        <div className="container grid manifesto__grid">
          <div className="manifesto__label" data-reveal>
            <span className="eyebrow">{t.manifesto.eyebrow}</span>
          </div>
          <div className="manifesto__body">
            <h2 id="manifesto-h" className="display t-l" data-reveal>
              <Title t={t.manifesto.title} />
            </h2>
            <div className="prose" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
              <p>{t.manifesto.body}</p>
            </div>
            <ul className="manifesto__triad" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
              {t.manifesto.triad.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section surface" aria-label={t.audiences.eyebrow}>
        <div className="container">
          <div className="aud">
            {(
              [
                { a: t.audiences.home, kje: "dom" as const, photo: "homeLight" as const, za: "dom" },
                { a: t.audiences.business, kje: "podjetja" as const, photo: "officeHall" as const, za: "podjetja" },
              ] as const
            ).map(({ a, kje, photo, za }, i) => (
              <article className="aud__card" key={kje} data-reveal style={{ "--d": `${i * 140}ms` } as React.CSSProperties}>
                <Photo k={photo} alt={a.photoAlt} sizes="(min-width: 900px) 50vw, 100vw" />
                <span className="aud__label">{a.label}</span>
                <h3 className="display t-s" style={{ fontSize: "var(--step-3)" }}>
                  {a.title}
                </h3>
                <p className="prose muted" style={{ maxWidth: "44ch" }}>
                  {a.body}
                </p>
                <ul className="aud__examples">
                  {a.examples.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                <Link className="aud__link" href={`${ROUTES.services}?za=${za}`} data-kje={kje}>
                  {a.link} <span className="arrow" aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section sindex" aria-labelledby="sindex-h">
        <div className="container">
          <div className="sindex__head" data-reveal>
            <span className="eyebrow">{t.services.homeIndexEyebrow}</span>
            <h2 id="sindex-h" className="display t-l">
              <Title t={t.services.homeIndexTitle} />
            </h2>
          </div>
          <ServiceIndex items={t.services.items} show={all} openLabel={t.services.open} />
        </div>
      </section>

      <Process t={t.process} />

      <section className="section" aria-label={t.values.eyebrow}>
        <div className="container">
          <div className="values">
            <div className="values__intro" data-reveal>
              <span className="eyebrow">{t.values.eyebrow}</span>
            </div>
            {t.values.items.map((v, i) => (
              <div className="value" key={v.name} data-reveal style={{ "--d": `${(i + 1) * 120}ms` } as React.CSSProperties}>
                <h3>{v.name}</h3>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="eco on-dark" aria-labelledby="eco-h">
        <Photo k="calmRoom" alt="" sizes="100vw" />
        <div className="container">
          <div className="eco__text" data-reveal>
            <span className="eyebrow">{t.eco.eyebrow}</span>
            <h2 id="eco-h" className="display t-l" style={{ marginTop: "1.25rem" }}>
              <Title t={t.eco.title} />
            </h2>
            <p>{t.eco.body}</p>
          </div>
        </div>
      </section>

      <Faq t={t.faq} />
      <CtaBand t={t.cta} contact={t.contact} forms={t.form} />
    </>
  );
}
