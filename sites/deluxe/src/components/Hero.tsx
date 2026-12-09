import type { Content } from "@/lib/types";
import { Roof, Sparkle, MailIcon, PhoneIcon } from "./Icons";
import { Title } from "./Title";

/** Hero: no photo exists that is good enough, so the hero is a typographic composition: promise on the left, a plum "house" of price tags on the right. */
export function Hero({ t }: { t: Content }) {
  const h = t.hero;
  const d = t.contact;
  return (
    <section className="hero" data-section="hero" aria-labelledby="hero-h">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{h.eyebrow}</p>
          <Title as="h1" id="hero-h" value={h.title} />
          <p className="lead">{h.sub}</p>
          <div className="hero__cta">
            <a className="btn btn--ink" href={`tel:${d.phoneTel}`} data-track>
              <PhoneIcon />
              <span>{h.primaryCta} <strong>{d.phoneDisplay}</strong></span>
            </a>
            <a className="btn btn--ghost" href={`mailto:${d.email}`}>
              <MailIcon />
              <span>{h.secondaryCta}</span>
            </a>
          </div>
          <ul className="facts">
            {h.facts.map((f) => (
              <li key={f}>
                <Sparkle className="facts__star" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="house">
          <Sparkle className="house__spark house__spark--a" />
          <Sparkle className="house__spark house__spark--b" />
          <Sparkle className="house__spark house__spark--c" />
          <Roof className="house__roof" />
          <p className="house__label">{h.tagsLabel}</p>
          <ul className="tags">
            {h.tags.map((tag, i) => (
              <li key={tag.name} className={`tag tag--${i + 1}`}>
                <p className="tag__name">{tag.name}</p>
                <h3 className="tag__price">{tag.price}</h3>
                <p className="tag__unit">{tag.unit}</p>
              </li>
            ))}
          </ul>
          <p className="house__note">{h.tagsNote}</p>
        </div>
      </div>
    </section>
  );
}
