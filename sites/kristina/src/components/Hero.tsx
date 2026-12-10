import type { Content } from "@/lib/types";
import { mailtoHref } from "@/lib/site";
import { DROP_PATH, MailIcon, PhoneIcon, Sparkle } from "./Icons";
import { Title } from "./Title";

/**
 * Hero: the firm has no real photos, so the hero is a drawing. The logo's drop is filled with tiles; once on load a
 * squeegee wipes grime off them (CSS only; with reduced motion the wall is simply clean).
 */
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
            <a className="btn btn--pink" href={`tel:${d.phoneTel}`} data-track>
              <PhoneIcon />
              <span>{h.primaryCta} <strong>{d.phoneDisplay}</strong></span>
            </a>
            <a className="btn btn--ghost" href={mailtoHref(d.email, t.mail.subject, t.mail.body)}>
              <MailIcon />
              <span>{h.secondaryCta}</span>
            </a>
          </div>
          <ul className="facts">
            {h.facts.map((f) => (
              <li key={f.label}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="art">
          <svg className="art__svg" viewBox="-20 0 140 112" role="img" aria-label={h.art}>
            <defs>
              <clipPath id="drop-clip"><path d={DROP_PATH} /></clipPath>
              <pattern id="tiles" width="12" height="12" patternUnits="userSpaceOnUse">
                <rect width="12" height="12" fill="#0b7ea3" />
                <rect x="0.9" y="0.9" width="10.2" height="10.2" rx="1.4" fill="#12a6d4" />
                <path d="M1.6 1.6h5.2L1.6 6.8Z" fill="#fff" opacity="0.22" />
              </pattern>
              <linearGradient id="shade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
                <stop offset="1" stopColor="#052c3b" stopOpacity="0.35" />
              </linearGradient>
            </defs>

            {/* print misregistration: a magenta outline slipped off the drop, and an ink shadow */}
            <path d={DROP_PATH} transform="translate(7 6)" fill="#052c3b" opacity="0.14" />
            <path d={DROP_PATH} transform="translate(-3.5 3.5)" fill="none" stroke="#ff5d7e" strokeWidth="1.4" />

            <g clipPath="url(#drop-clip)">
              <rect width="100" height="112" fill="url(#tiles)" />
              <rect width="100" height="112" fill="url(#shade)" />
              {/* the logo's streak */}
              <path d="M30 26 44 12" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity="0.9" />
              <g className="art__grime">
                <polygon points="22,-12 230,-12 230,130 2,130" fill="#8c8a66" opacity="0.88" />
                <circle cx="62" cy="40" r="9" fill="#6f6d4f" opacity="0.5" />
                <circle cx="44" cy="78" r="12" fill="#6f6d4f" opacity="0.45" />
                <circle cx="70" cy="92" r="7" fill="#6f6d4f" opacity="0.5" />
                <circle cx="52" cy="22" r="5" fill="#6f6d4f" opacity="0.5" />
                <rect x="-6" y="-12" width="230" height="142" fill="url(#tiles)" opacity="0.16" />
              </g>
            </g>

            <g className="art__squeegee">
              <line x1="22" y1="-12" x2="2" y2="130" stroke="#ff5d7e" strokeWidth="3.6" strokeLinecap="round" />
              <line x1="12" y1="50" x2="-14" y2="44" stroke="#052c3b" strokeWidth="5" strokeLinecap="round" />
            </g>
          </svg>
          <Sparkle className="art__spark art__spark--a" />
          <Sparkle className="art__spark art__spark--b" />
          <Sparkle className="art__spark art__spark--c" />
        </div>
      </div>
    </section>
  );
}
