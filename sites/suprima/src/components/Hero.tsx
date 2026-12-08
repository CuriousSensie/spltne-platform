import Image from "next/image";
import hero from "@/assets/hero.jpg";
import type { Content } from "@/lib/types";
import { MailIcon, PhoneIcon } from "./Icons";
import { Title } from "./Title";

export function Hero({ t }: { t: Content }) {
  return (
    <section className="hero" data-section="hero" aria-labelledby="hero-h">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <Title as="h1" id="hero-h" value={t.hero.title} />
          <p className="lead">{t.hero.sub}</p>
          <div className="actions">
            <a className="btn btn--sun" href={`tel:${t.contact.phoneTel}`}>
              <PhoneIcon />
              <span>
                {t.hero.primaryCta} <strong>{t.contact.phoneDisplay}</strong>
              </span>
            </a>
            <a className="btn btn--ghost" href={`mailto:${t.contact.email}`}>
              <MailIcon />
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>
        </div>
        <div className="hero__art">
          <div className="hero__photo">
            <Image src={hero} alt={t.hero.photoAlt} fill priority sizes="(min-width: 960px) 520px, 90vw" />
          </div>
          <span className="hero__drop hero__drop--a" aria-hidden="true" />
          <span className="hero__drop hero__drop--b" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
