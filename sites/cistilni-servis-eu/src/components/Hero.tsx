import Image from "next/image";
import heroLift from "@/assets/photo/hero-lift.jpg";
import type { Content } from "@/lib/types";
import { MailIcon, PhoneIcon } from "./Icons";
import { Title } from "./Title";

/** Hero: who it is for, the height angle, one action; real boom-lift photo with a level ruler; proof strip below. */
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
            <a className="btn btn--call" href={`tel:${t.contact.phoneTel}`} data-track>
              <PhoneIcon />
              {h.primaryCta}
            </a>
            <a className="btn btn--ghost" href={`mailto:${t.contact.email}`}>
              <MailIcon />
              {h.secondaryCta}
            </a>
          </div>
        </div>
        <figure className="hero__photo">
          <div className="ruler" aria-hidden="true" />
          <div className="hero__frame">
            <Image src={heroLift} alt={h.photoAlt} fill priority sizes="(max-width: 900px) 90vw, 440px" />
          </div>
          <figcaption className="tag">{h.proof[0]?.label}</figcaption>
        </figure>
      </div>
      <div className="proof">
        <ul className="wrap proof__row">
          {h.proof.map((p) => (
            <li key={p.label}>
              <span className="proof__label">{p.label}</span>
              <span className="proof__value">{p.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
