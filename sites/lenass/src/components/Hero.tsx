import Image from "next/image";
import type { CSSProperties } from "react";
import big from "@/assets/hero-stroj.jpg";
import mat from "@/assets/hero-predpraznik.jpg";
import facade from "@/assets/hero-fasada.jpg";
import type { Content } from "@/lib/types";
import { ArcMark, MailIcon, PhoneIcon } from "./Icons";
import { Title } from "./Title";

const PHOTOS = [big, mat, facade];
const TICKS = Array.from({ length: 24 }, (_, h) => h);

/** Hero: the promise (your hour), who it is for, one action (call). A dial-like orbit of round real video frames. */
export function Hero({ t }: { t: Content }) {
  const h = t.hero;
  return (
    <section className="hero" data-section="hero" aria-labelledby="hero-h">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <ArcMark />
            {h.eyebrow}
          </p>
          <Title as="h1" id="hero-h" value={h.title} />
          <p className="lead">{h.sub}</p>
          <div className="hero__cta">
            <a className="btn btn--leaf" href={`tel:${t.contact.phoneTel}`} data-track>
              <PhoneIcon />
              <span>{h.primaryCta}</span>
            </a>
            <a className="btn btn--line" href={`mailto:${t.contact.email}`}>
              <MailIcon />
              <span>{h.secondaryCta}</span>
            </a>
          </div>
          <p className="hero__note">{h.callNote}</p>
          <div className="chips">
            <span className="chips__label">{h.chipsLabel}</span>
            <ul>
              {h.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          </div>
        </div>

        <figure className="orbit">
          <svg className="orbit__rings" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
            <circle cx="50" cy="50" r="48.5" className="orbit__ring" />
            {TICKS.map((i) => {
              const a = (i / 24) * Math.PI * 2;
              const r1 = 48.5;
              const r2 = i % 6 === 0 ? 44.5 : 46.5;
              return (
                <line
                  key={i}
                  x1={(50 + r1 * Math.sin(a)).toFixed(2)}
                  y1={(50 - r1 * Math.cos(a)).toFixed(2)}
                  x2={(50 + r2 * Math.sin(a)).toFixed(2)}
                  y2={(50 - r2 * Math.cos(a)).toFixed(2)}
                  className="orbit__tick"
                />
              );
            })}
            <path d="M 29 84.5 A 41 41 0 0 1 9.5 56" className="orbit__swoosh" />
          </svg>
          {PHOTOS.map((src, i) => (
            <span key={i} className={`orb orb--${i + 1}`} style={{ "--i": i } as CSSProperties}>
              <Image src={src} alt={h.photoAlts[i] ?? ""} sizes="(max-width: 900px) 60vw, 340px" priority={i === 0} />
            </span>
          ))}
          <p className="stamp">
            <span>{h.badgeLabel}</span>
            <strong>{h.badgeValue}</strong>
          </p>
          <figcaption>{h.photoCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
