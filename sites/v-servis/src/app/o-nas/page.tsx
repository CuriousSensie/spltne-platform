import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Photo } from "@/components/Photo";
import { PageHead } from "@/components/PageHead";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.about.metaTitle, description: t.about.metaDescription };
}

export default async function AboutPage() {
  const t = await getContent();
  const a = t.about;
  const hasOwner = a.owner.quote.trim() !== "" && a.owner.name.trim() !== "";

  return (
    <>
      <PageHead eyebrow={a.eyebrow} title={a.title} lead={a.lead} homeLabel={t.nav.breadcrumbHome} current={t.nav.about} />

      <section className="section--tight" aria-label={a.storyLabel}>
        <div className="container split">
          <div className="split__label" data-reveal>
            <span className="eyebrow">{a.storyLabel}</span>
            <Photo k="broom" alt={a.photoAlt} sizes="(min-width: 960px) 30vw, 100vw" className="about-photo" />
          </div>
          <div className="prose" data-reveal>
            {a.story.map((p) => (
              <p key={p} style={{ fontSize: "var(--step-1)", maxWidth: "46ch" }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-label={a.pull}>
        <div className="container">
          <p className="pull" data-reveal>
            {a.pull}
          </p>
        </div>
      </section>

      <section className="section surface" aria-labelledby="method-h">
        <div className="container split">
          <div className="split__label" data-reveal>
            <span className="eyebrow">{a.methodLabel}</span>
            <h2 id="method-h" className="display t-m">
              {a.methodTitle}
            </h2>
          </div>
          <ol className="vsteps">
            {a.method.map((s, i) => (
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

      <section className="section" aria-labelledby="respect-h">
        <div className="container split">
          <div className="split__label" data-reveal>
            <span className="eyebrow">{a.respectLabel}</span>
            <h2 id="respect-h" className="display t-m">
              {a.respectTitle}
            </h2>
          </div>
          <div className="prose" data-reveal>
            {a.respect.map((p) => (
              <p key={p} style={{ fontSize: "var(--step-1)", maxWidth: "46ch" }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {hasOwner ? (
        <section className="section--tight">
          <div className="container owner" data-reveal>
            {a.owner.photo.src ? (
              // Owner photo is supplied by URL in the admin, so a plain img is used here.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={a.owner.photo.src} alt={a.owner.photo.alt} width={480} height={560} style={{ width: "100%", height: "auto" }} />
            ) : null}
            <figure>
              <blockquote>{a.owner.quote}</blockquote>
              <figcaption>
                <cite>
                  {a.owner.name}
                  {a.owner.role ? `, ${a.owner.role}` : ""}
                </cite>
              </figcaption>
            </figure>
          </div>
        </section>
      ) : null}

      <section className="section surface" aria-label={a.whyLabel}>
        <div className="container split">
          <div className="split__label" data-reveal>
            <span className="eyebrow">{a.whyLabel}</span>
          </div>
          <ul className="why" data-reveal>
            {a.why.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand t={t.cta} contact={t.contact} forms={t.form} />
    </>
  );
}
