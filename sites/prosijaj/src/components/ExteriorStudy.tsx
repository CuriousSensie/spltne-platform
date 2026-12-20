"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import drawing from "@/assets/exterior.webp";
import facade from "@/assets/material-facade.webp";
import roof from "@/assets/material-roof.webp";
import timber from "@/assets/material-timber.webp";
import paving from "@/assets/material-paving.webp";
import type { SiteContent } from "@/content";

const surfaces = [
  { key: "roof", x: "59%", y: "27%", sample: roof },
  { key: "facade", x: "47%", y: "66%", sample: facade },
  { key: "timber", x: "80%", y: "55%", sample: timber },
  { key: "paving", x: "51%", y: "92%", sample: paving },
] as const;

interface Props {
  hero: SiteContent["hero"];
  children: ReactNode;
}

export function ExteriorStudy({ hero, children }: Props) {
  const [active, select] = useState(1);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleArrow(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = surfaces.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="hero" data-section="hero" aria-labelledby="heading-main">
      <div className="hero-layout">
        {children}
        <div className="study">
          <p className="study-instruction"><span aria-hidden="true">↘</span>{hero.choice}</p>
          <div className="study-stage">
            <figure className="study-picture">
              <Image src={drawing} alt={hero.drawingAlt} sizes="(max-width: 820px) 100vw, 66vw" fetchPriority="high" loading="eager" />
              <figcaption className="study-credit">{hero.drawingCaption}</figcaption>
            </figure>
            <div className="study-controls" role="tablist" aria-label={hero.choice}>
              {surfaces.map(({ key, x, y }, i) => (
                <button
                  key={key}
                  ref={(element) => { tabs.current[i] = element; }}
                  className={`surface-tab surface-tab--${key}`}
                  style={{ "--point-x": x, "--point-y": y } as CSSProperties}
                  type="button"
                  role="tab"
                  id={`surface-tab-${key}`}
                  aria-controls={`surface-panel-${key}`}
                  aria-selected={active === i}
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(event) => handleArrow(event, i)}
                >
                  <span className="surface-dot" aria-hidden="true" />
                  <span className="surface-name">{hero.surfaces[key].name || hero.surfaces[key].title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="surface-band">
        {surfaces.map(({ key, sample }, i) => {
          const detail = hero.surfaces[key];
          const testimonial = detail.quote.trim() && detail.nameOfAuthor.trim();
          return (
            <div
              className="surface-panel"
              key={key}
              id={`surface-panel-${key}`}
              role="tabpanel"
              aria-labelledby={`surface-tab-${key}`}
              hidden={active !== i}
              tabIndex={0}
            >
              <div className="surface-description">
                <h2>{detail.title || detail.name}</h2>
                <p>{detail.scope || hero.empty}</p>
                {detail.detail && (
                  <dl className="surface-detail">
                    <div>
                      <dt>{detail.detailLabel}</dt>
                      <dd>{detail.detail}</dd>
                    </div>
                  </dl>
                )}
                {testimonial && (
                  <figure className="surface-quote">
                    <blockquote><p>{detail.quote}</p></blockquote>
                    <figcaption>{detail.nameOfAuthor}</figcaption>
                  </figure>
                )}
              </div>
              <figure className={`material-sample material-sample--${key}`}>
                <Image src={sample} alt="" sizes="(max-width: 820px) 90vw, 46vw" loading="eager" />
                <figcaption>{hero.detailCaption}</figcaption>
              </figure>
            </div>
          );
        })}
      </div>
    </section>
  );
}
