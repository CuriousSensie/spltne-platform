import { notFound } from "next/navigation";
import { HIDDEN_PAGES } from "@/lib/site";
import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { Title } from "@/components/Title";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.about.metaTitle, description: t.about.metaDescription };
}

export default async function AboutPage() {
  if (HIDDEN_PAGES) notFound();
  const t = await getContent();
  const a = t.about;
  const { contact: c, media } = t;
  return (
    <>
      <PageHead nav={t.nav} trail={t.nav.about} eyebrow={a.eyebrow} title={a.title} lead={a.lead} />

      <section className="section" aria-labelledby="story-title">
        <div className="container split">
          <Photo name="stairSkylight" alt={media.stairSkylight} ratio="4 / 5" sizes="(min-width: 960px) 38vw, 92vw" position="60% 50%" />
          <div>
            <h2 id="story-title" className="display t-h1 rv">
              <Title value={a.storyTitle} />
            </h2>
            <div className="prose rv" style={{ marginTop: "2rem" }}>
              {a.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section surface" aria-labelledby="roots-title">
        <div className="container split">
          <div>
            <p className="eyebrow rv">{a.rootsEyebrow}</p>
            <h2 id="roots-title" className="display t-h1 rv" style={{ marginTop: "1.25rem" }}>
              <Title value={a.rootsTitle} />
            </h2>
            <div className="prose rv" style={{ marginTop: "1.5rem" }}>
              {a.roots.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ul className="facts facts--plain rv" style={{ gridTemplateColumns: "1fr", marginTop: 0 }}>
            {a.regions.map((r) => (
              <li key={r} className="display" style={{ fontSize: "var(--t-h2)", fontWeight: 340, paddingBlock: "1.25rem" }}>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="people-title">
        <div className="container split">
          <div>
            <p className="eyebrow rv">{a.peopleEyebrow}</p>
            <h2 id="people-title" className="display t-h1 rv" style={{ marginTop: "1.25rem" }}>
              <Title value={a.peopleTitle} />
            </h2>
            <div className="prose rv" style={{ marginTop: "2rem" }}>
              {a.people.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="dcard rv">
            <p className="eyebrow">{a.directorEyebrow}</p>
            <p className="display t-h2" style={{ marginTop: "1.5rem" }}>
              {c.director}
            </p>
            <p className="small" style={{ marginTop: "0.25rem" }}>
              {c.directorRole}
            </p>
            {a.directorQuote ? (
              <blockquote className="display t-h3" style={{ margin: "2rem 0 0" }}>
                {a.directorQuote}
              </blockquote>
            ) : (
              <p className="prose" style={{ marginTop: "1.5rem" }}>
                {a.directorBody}
              </p>
            )}
            <p style={{ marginTop: "1.5rem" }}>
              <a href={`mailto:${c.email}`}>{c.email}</a>
              <br />
              <a href={`tel:${c.phoneTel}`}>{c.phoneDisplay}</a>
            </p>
          </div>
        </div>
      </section>

      {a.partnersTitle ? (
        <section className="section--tight" aria-labelledby="partners-title">
          <div className="container">
            <h2 id="partners-title" className="eyebrow">
              {a.partnersTitle}
            </h2>
            <ul className="chips" style={{ marginTop: "1rem" }}>
              {a.partners.map((p) => (
                <li key={p.name}>
                  <a className="chip" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }} href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaBand contact={c} title={a.ctaTitle} primary={t.servicesLabels.ctaButton} note={t.servicesLabels.ctaNote} />
    </>
  );
}
