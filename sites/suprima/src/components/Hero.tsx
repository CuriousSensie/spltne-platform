import Image from "next/image";
import hero from "@/assets/hero.jpg";
import type { Content } from "@/lib/types";
import { Bubbles, MailIcon, PhoneIcon, TickIcon } from "./Icons";
import { Title } from "./Title";

/** Hero: the promise, who it is for, one action (call). Photo in an arch with the brand's bubbles. */
export function Hero({ t }: { t: Content }) {
  const h = t.hero;
  return (
    <section className="hero" data-section="hero" aria-labelledby="hero-h">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{h.eyebrow}</p>
          <Title as="h1" id="hero-h" value={h.title} />
          <p className="lead">{h.sub}</p>
          <div className="hero__cta">
            <a className="btn btn--sun" href={`tel:${t.contact.phoneTel}`} data-track>
              <PhoneIcon />
              <span>{h.primaryCta}</span>
            </a>
            <a className="btn btn--ghost" href={`mailto:${t.contact.email}`}>
              <MailIcon />
              <span>{h.secondaryCta}</span>
            </a>
          </div>
          <ul className="chips">
            {h.chips.map((chip) => (
              <li key={chip}>
                <TickIcon />
                <span>{chip}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__art">
          <Bubbles className="hero__bubbles" />
          <div className="hero__photo">
            <Image src={hero} alt={h.photoAlt} sizes="(max-width: 900px) 90vw, 520px" priority />
          </div>
          <p className="stamp">
            <span>{h.badgeLabel}</span>
            <strong>{h.badgeValue}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
