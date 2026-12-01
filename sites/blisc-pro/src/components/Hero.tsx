import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { HeroSheen } from "@/components/HeroSheen";
import { RoofOrnament } from "@/components/RoofOrnament";
import { Title } from "@/components/Title";
import { ANCHORS, anchor } from "@/lib/site";
import type { Content } from "@/lib/types";

export function Hero({ t }: { t: Content }) {
  const { hero, brand, contact } = t;
  return (
    <section id={ANCHORS.top} className="hero" data-surface="navy" data-hero aria-labelledby="hero-title">
      <RoofOrnament className="hero__roof" glints />
      <div className="hero__in">
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <h1 id="hero-title" className="hero__title">
          <Title t={hero.title} />
        </h1>
        <p className="hero__sub">{hero.sub}</p>
        <div className="hero__cta">
          <Button href={`tel:${contact.phoneTel}`} variant="solid" large>
            {hero.ctaCall} {contact.phoneDisplay}
          </Button>
          <Button href={anchor(ANCHORS.inquiry)} variant="onNavy" large>
            {hero.ctaInquiry}
          </Button>
        </div>
        {brand.since ? <p className="hero__since">{brand.since}</p> : null}
      </div>
      <HeroSheen wordmark={brand.name} />
    </section>
  );
}
