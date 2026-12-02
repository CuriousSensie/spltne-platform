import type { CSSProperties } from "react";
import { Button } from "@/components/Button";
import { DimLine } from "@/components/DimLine";
import { HeroPlate } from "@/components/HeroPlate";
import { Title } from "@/components/Title";
import { mailto } from "@/lib/mail";
import type { Content } from "@/lib/types";

export function Hero({ t }: { t: Content }) {
  const { hero, contact, contactForm } = t;
  return (
    <section id="vrh" className="s s--paper hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <div className="hero__in" style={{ "--d": "0ms" } as CSSProperties}>
            <DimLine label={hero.eyebrow} />
          </div>
          <h1 id="hero-title" className="h1 hero__title hero__in" style={{ "--d": "80ms" } as CSSProperties}>
            <Title value={hero.title} />
          </h1>
          <p className="lead hero__lead hero__in" style={{ "--d": "160ms" } as CSSProperties}>
            {hero.lead}
          </p>
          <div className="hero__actions hero__in" style={{ "--d": "240ms" } as CSSProperties}>
            <Button href={mailto(contact.email, contactForm.mailSubject)} variant="primary" icon="arrow">
              {hero.primary}
            </Button>
            <p className="hero__call">
              <span>{hero.secondary}</span>{" "}
              <a className="hero__phone" href={`tel:${contact.phoneTel}`}>
                {contact.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
        <div className="hero__plate hero__in" style={{ "--d": "200ms" } as CSSProperties}>
          <HeroPlate hero={hero} unit={t.doseg.unit} />
        </div>
      </div>
    </section>
  );
}
