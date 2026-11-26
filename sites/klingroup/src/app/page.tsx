import Link from "next/link";
import { Btn } from "@/components/Btn";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { HeroArt } from "@/components/HeroArt";
import type { IlloKind } from "@/components/Illustration";
import { Method } from "@/components/Method";
import { Photo } from "@/components/Photo";
import { ReferenceMap } from "@/components/ReferenceMap";
import { ServiceRows } from "@/components/ServiceRows";
import { Ticker } from "@/components/Ticker";
import { Title } from "@/components/Title";
import { referenceCount, references } from "@/data/references";
import { getContent } from "@/lib/content";
import type { ImgKey } from "@/lib/images";
import { placePins } from "@/lib/refs";
import { ROUTES } from "@/lib/site";

const AUDIENCE_MEDIA: readonly { photo: ImgKey; position: string }[] = [
  { photo: "stairGlass", position: "50% 40%" },
  { photo: "office", position: "40% 50%" },
  { photo: "schoolHall", position: "50% 50%" },
  { photo: "glassCorner", position: "50% 30%" },
];
const METHOD_ILLO: readonly IlloKind[] = ["window", "desk", "floor", "stairs"];

export default async function HomePage() {
  const t = await getContent();
  const { hero, proof, manifesto, services, audience, mapTeaser, method, values, careers, faq, cta, contact, referencesPage, media } = t;

  return (
    <>
      <section className="hero">
        <div className="container grid12 hero__grid">
          <div className="hero__copy">
            <p className="eyebrow hero-in">{hero.eyebrow}</p>
            <h1 className="display t-hero hero-in hero-in--h1" style={{ ["--i" as string]: 1 }}>
              <Title value={hero.title} />
            </h1>
            <p className="lead hero__lead hero-in" style={{ ["--i" as string]: 2 }}>
              {hero.lead}
            </p>
            <div className="hero__actions hero-in" style={{ ["--i" as string]: 3 }}>
              <Btn href={`${ROUTES.contact}#ogled`}>{hero.primary}</Btn>
              <Btn href={`tel:${contact.phoneTel}`} variant="ghost" arrow={false}>
                {hero.secondary} {contact.phoneDisplay}
              </Btn>
            </div>
          </div>
          <HeroArt caption={t.art.caption} alt={media.stairSkylight} />
        </div>
      </section>

      <div className="container">
        <dl className="proof">
          <div className="proof__item rv">
            <dt className="small">{proof.employeesLabel}</dt>
            <dd className="proof__value">{proof.employeesValue}</dd>
          </div>
          <div className="proof__item rv" style={{ ["--i" as string]: 1 }}>
            <dt className="small">{proof.referencesLabel}</dt>
            <dd className="proof__value">{referenceCount}</dd>
          </div>
          <div className="proof__item rv" style={{ ["--i" as string]: 2 }}>
            <dt className="small">{proof.regionsLabel}</dt>
            <dd className="proof__value">{proof.regionsValue}</dd>
          </div>
        </dl>
      </div>

      <section className="section" aria-labelledby="manifesto-title">
        <div className="container split">
          <Photo name="stairGlass" alt={media.stairGlass} ratio="4 / 5" sizes="(min-width: 960px) 38vw, 92vw" position="50% 35%" />
          <div>
            <p className="eyebrow rv">{manifesto.eyebrow}</p>
            <h2 id="manifesto-title" className="display t-h1 rv" style={{ marginTop: "1.25rem" }}>
              <Title value={manifesto.title} />
            </h2>
            <p className="lead rv" style={{ marginTop: "1.75rem", maxWidth: "34ch" }}>
              {manifesto.p1}
            </p>
            <ul className="facts rv">
              {manifesto.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="rv" style={{ marginTop: "2rem" }}>
              <Link className="link-arrow" href={ROUTES.about}>
                {manifesto.more}
                <span className="btn__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="bleed" aria-label={manifesto.eyebrow}>
        <div className="bleed__img">
          <Photo name="glassEntrance" alt={media.glassEntrance} ratio="auto" sizes="100vw" position="50% 45%" />
        </div>
        <div className="container">
          <blockquote className="rv">
            <Title value={manifesto.quote} />
          </blockquote>
        </div>
      </section>

      <section id="storitve" className="section" aria-labelledby="services-title">
        <div className="container">
          <div className="shead shead--split">
            <div>
              <p className="eyebrow rv">{services.eyebrow}</p>
              <h2 id="services-title" className="display t-h1 rv" style={{ marginTop: "1.25rem" }}>
                <Title value={services.title} />
              </h2>
            </div>
            <p className="lead rv">{services.lead}</p>
          </div>
          <ServiceRows services={services} media={media} />
        </div>
      </section>

      <section className="section surface" aria-labelledby="aud-title">
        <div className="container">
          <div className="shead">
            <p className="eyebrow rv">{audience.eyebrow}</p>
            <h2 id="aud-title" className="display t-h1 rv">
              <Title value={audience.title} />
            </h2>
          </div>
          <div className="tiles">
            {audience.items.map((a, i) => {
              const m = AUDIENCE_MEDIA[i] ?? AUDIENCE_MEDIA[0];
              if (!m) return null;
              return (
                <article key={a.name} className="tile rv" style={{ ["--i" as string]: i }}>
                  <Photo name={m.photo} alt={media[m.photo]} ratio="4 / 5" sizes="(min-width: 1100px) 22vw, (min-width: 700px) 44vw, 92vw" position={m.position} />
                  <h3 className="display t-h3">{a.name}</h3>
                  <p className="small">{a.body}</p>
                  <Link href={a.href}>{a.link} →</Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mapband band" aria-labelledby="map-title">
        <div className="container grid12" style={{ rowGap: "3rem", alignItems: "center" }}>
          <div className="teaser__copy">
            <p className="eyebrow rv">{mapTeaser.eyebrow}</p>
            <h2 id="map-title" className="display t-h1 rv" style={{ marginTop: "1.25rem" }}>
              <Title value={mapTeaser.title} />
            </h2>
            <p className="lead rv" style={{ marginTop: "1.5rem" }}>
              {mapTeaser.lead}
            </p>
            <p className="rv" style={{ marginTop: "2rem" }}>
              <Btn href={ROUTES.references} variant="ghost">
                {mapTeaser.link} ({referenceCount})
              </Btn>
            </p>
          </div>
          <div className="teaser__map rv">
            <ReferenceMap
              pins={placePins(references)}
              aria={referencesPage.mapAria}
              clientsAt={referencesPage.clientsAt}
              hrefBase={ROUTES.references}
              hq="Ravne na Koroškem"
              rays
            />
          </div>
        </div>
        <div className="container">
          <Ticker names={references.map((r) => r.name)} label={mapTeaser.tickerLabel} />
        </div>
      </section>

      <section className="section" aria-labelledby="method-title">
        <div className="container">
          <div className="shead">
            <p className="eyebrow rv">{method.eyebrow}</p>
            <h2 id="method-title" className="display t-h1 rv">
              <Title value={method.title} />
            </h2>
          </div>
          <Method steps={method.steps} illos={METHOD_ILLO} />
          <p className="small" style={{ marginTop: "2.5rem" }}>
            {method.note}
          </p>
        </div>
      </section>

      <section className="section--tight" aria-labelledby="values-title" style={{ paddingBottom: "var(--sp-6)" }}>
        <div className="container">
          <div className="shead">
            <p className="eyebrow rv">{values.eyebrow}</p>
            <h2 id="values-title" className="display t-h2 rv">
              <Title value={values.title} />
            </h2>
          </div>
          <div className="values">
            {values.items.map((v, i) => (
              <article key={v.name} className="values__item rv" style={{ ["--i" as string]: i }}>
                <h3 className="display t-h3">{v.name}</h3>
                <p className="prose">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface" aria-labelledby="careers-title">
        <div className="container split split--careers">
          <div>
            <p className="eyebrow rv">{careers.eyebrow}</p>
            <h2 id="careers-title" className="display t-h2 rv" style={{ marginTop: "1.25rem" }}>
              <Title value={careers.title} />
            </h2>
            <p className="prose rv" style={{ marginTop: "1.5rem" }}>
              {careers.body}
            </p>
            <p className="rv" style={{ marginTop: "2rem" }}>
              <Btn href={ROUTES.careers}>{careers.link}</Btn>
            </p>
          </div>
          <Photo name="office" alt={media.office} ratio="16 / 10" sizes="(min-width: 960px) 55vw, 92vw" position="35% 50%" />
        </div>
      </section>

      <Faq faq={faq} />

      <CtaBand contact={contact} eyebrow={cta.eyebrow} title={cta.title} primary={cta.primary} note={cta.note} />
    </>
  );
}
