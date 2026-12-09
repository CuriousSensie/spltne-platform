import Image from "next/image";
import kombi from "@/assets/kombi.jpg";
import foam from "@/assets/delo-pena.jpg";
import type { Content } from "@/lib/types";
import { Drip, PhoneIcon, Sparkle } from "./Icons";
import { Title } from "./Title";

/** Hero: the promise, proof near the top, one action (call). The real van hangs under the logo's drip bar. */
export function Hero({ t }: { t: Content }) {
  const h = t.hero;
  return (
    <section className="hero" data-section="hero" aria-labelledby="hero-h">
      <Sparkle className="hero__spark hero__spark--a" />
      <Sparkle className="hero__spark hero__spark--b" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{h.eyebrow}</p>
          <Title as="h1" id="hero-h" value={h.title} />
          <p className="lead">{h.sub}</p>
          <div className="hero__cta">
            <a className="btn btn--orange" href={`tel:${t.contact.phoneTel}`} data-track>
              <PhoneIcon />
              <span>{h.primaryCta}</span>
              <strong>{t.contact.phoneDisplay}</strong>
            </a>
          </div>
          <ul className="trust">
            {h.trust.map((x) => (
              <li key={x.value}>
                <strong>{x.value}</strong>
                <span>{x.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__art">
          <div className="hero__van">
            <Image src={kombi} alt={h.photoAlt} sizes="(max-width: 900px) 92vw, 600px" priority />
            <Drip className="hero__drip" />
          </div>
          <div className="hero__side">
            <Image src={foam} alt={h.photo2Alt} sizes="200px" />
          </div>
          <div className="vancard">
            <p className="vancard__label">
              <Sparkle className="spark" />
              {h.vanLabel}
            </p>
            <ul>
              {h.vanList.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
