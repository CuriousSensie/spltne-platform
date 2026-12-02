import { Btn } from "@/components/Btn";
import { HeroSheet } from "@/components/HeroSheet";
import { Photo } from "@/components/Photo";
import { Seal } from "@/components/Seal";
import { Title } from "@/components/Title";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  hero: Content["hero"];
  contact: Content["contact"];
}

export function Hero({ hero, contact }: Props) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            <Title value={hero.title} />
          </h1>
          <p className="lead hero__sub">{hero.sub}</p>
          <div className="hero__cta">
            <Btn href={`#${ANCHORS.inquiry}`}>{hero.cta}</Btn>
            <Btn href={`tel:${contact.phoneTel}`} variant="secondary" icon="phone">
              {hero.ctaCall}
            </Btn>
          </div>
          <p className="hero__person">
            <span>{contact.card.person}</span>
            <span aria-hidden="true">·</span>
            <span>{contact.person}</span>
          </p>
        </div>
        <div className="hero__media">
          <div className="hero__photo">
            <Photo k="hero" alt={hero.photoAlt} sizes="(min-width: 1024px) 640px, 100vw" priority />
          </div>
          <Seal text={hero.seal} alt={hero.sealAlt} size={88} filled className="hero__seal" />
          <HeroSheet sheet={hero.sheet} />
        </div>
      </div>
    </section>
  );
}
