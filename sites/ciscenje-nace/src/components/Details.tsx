import Image from "next/image";
import timber from "@/assets/terrace-detail.jpg";
import upholstery from "@/assets/upholstery-detail.jpg";
import type { SiteContent } from "@/content";

const venues = ["business", "shared", "renovation"] as const;

export function ServicesSection({ copy, phoneHref }: { copy: SiteContent["services"]; phoneHref: string }) {
  return (
    <section className="scope" data-section="services" aria-labelledby="services-title">
      <div className="wrap scope__sheet">
        <div className="scope__intro">
          <h2 id="services-title">{copy.title}</h2>
          <p>{copy.description}</p>
        </div>

        <div className="scope__table">
          <div className="scope__labels" aria-hidden="true">
            <span>{copy.placeLabel}</span>
            <span>{copy.workLabel}</span>
            <span>{copy.occasionLabel}</span>
          </div>
          <ul className="scope__entries">
            {venues.map((venue) => (
              <li className="scope__entry" key={venue}>
                <h3>{copy[venue].place}</h3>
                <p>{copy[venue].work}</p>
                <p className="scope__occasion">{copy[venue].occasion}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="scope__visit">
          <div>
            <h3>{copy.visitTitle}</h3>
            <p>{copy.visitDescription}</p>
          </div>
          <div className="scope__call">
            <p>{copy.preparation}</p>
            {phoneHref && (
              <a className="call-button" href={phoneHref} data-track>
                {copy.appointment}<span className="call-mark" aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const surfaces = ["floor", "sill", "worktop"] as const;

export function StoneSection({ copy }: { copy: SiteContent["stone"] }) {
  return (
    <section className="stone" data-section="stone" aria-labelledby="stone-title">
      <div className="wrap stone__layout">
        <div className="stone__intro">
          <h2 id="stone-title">{copy.title}</h2>
          <p>{copy.description}</p>
        </div>
        <div className="materials">
          <p className="materials__label">{copy.diagramLabel}</p>
          <div className="materials__samples">
            {surfaces.map((surface) => (
              <article key={surface} className={`sample sample--${surface}`}>
                <div className="sample__drawing" aria-hidden="true">
                  <div className="sample__model">
                    <span className="sample__structure" />
                    <span className="sample__case" />
                    <span className="sample__front" />
                    <span className="sample__end" />
                    <span className="sample__top" />
                    <span className="sample__rule" />
                  </div>
                </div>
                <div className="sample__annotation">
                  <h3>{copy[surface].label}</h3>
                  <p>{copy[surface].description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WorkSection({ copy }: { copy: SiteContent["work"] }) {
  return (
    <section className="work" data-section="work" aria-labelledby="work-title">
      <div className="wrap work__spread">
        <h2 id="work-title">{copy.title}</h2>
        <figure className="work__print work__print--upholstery">
          <Image src={upholstery} alt={copy.upholstery.alt} sizes="(max-width: 620px) 90vw, 580px" />
          <figcaption>
            <h3>{copy.upholstery.title}</h3>
            <p>{copy.upholstery.description}</p>
          </figcaption>
        </figure>
        <figure className="work__print work__print--terrace">
          <Image src={timber} alt={copy.timber.alt} sizes="(max-width: 620px) 76vw, 410px" />
          <figcaption>
            <h3>{copy.timber.title}</h3>
            <p>{copy.timber.description}</p>
          </figcaption>
        </figure>
        <p className="work__credit">{copy.credit}</p>
      </div>
    </section>
  );
}
