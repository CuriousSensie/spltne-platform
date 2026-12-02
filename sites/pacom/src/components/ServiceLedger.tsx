"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Title } from "@/components/Title";
import { rv } from "@/lib/reveal";
import { ANCHORS, PRESELECT_EVENT, SERVICE_PHOTOS, SERVICE_PRESELECT } from "@/lib/site";
import type { PhotoKey } from "@/lib/site";
import type { PreselectDetail } from "@/lib/site";
import type { Content } from "@/lib/types";

const FALLBACK_PHOTO: PhotoKey = "business";

/** Six services as ledger line items. On desktop a sticky frame crossfades to the photo of the active row. */
export function ServiceLedger({ services }: { services: Content["services"] }) {
  const [active, setActive] = useState(0);
  const rows = useRef<Array<HTMLLIElement | null>>([]);

  // The row crossing a thin band in the middle of the viewport becomes active (desktop only: the frame is hidden below 1024px).
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(min-width: 1024px)");
    let io: IntersectionObserver | null = null;
    const start = () => {
      io?.disconnect();
      io = null;
      if (!mq.matches) return;
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              const idx = rows.current.indexOf(e.target as HTMLLIElement);
              if (idx >= 0) setActive(idx);
            }
          }
        },
        { rootMargin: "-42% 0px -48% 0px", threshold: 0 },
      );
      rows.current.forEach((r) => r && io?.observe(r));
    };
    start();
    mq.addEventListener("change", start);
    return () => {
      mq.removeEventListener("change", start);
      io?.disconnect();
    };
  }, []);

  const preselect = useCallback((e: MouseEvent<HTMLAnchorElement>, detail: PreselectDetail) => {
    // With JavaScript the builder scrolls and focuses itself; without it the plain anchor does the job.
    e.preventDefault();
    window.dispatchEvent(new CustomEvent<PreselectDetail>(PRESELECT_EVENT, { detail }));
  }, []);

  return (
    <section id={ANCHORS.services} className="services section" aria-labelledby="services-title">
      <div className="wrap services__grid">
        <div className="services__main">
          <header className="services__head" {...rv()}>
            <p className="eyebrow">{services.eyebrow}</p>
            <h2 id="services-title" className="h2">
              <Title value={services.title} />
            </h2>
            <p className="lead">{services.intro}</p>
          </header>
          <ol className="ledger">
            {services.items.map((item, i) => (
              <li
                key={item.name}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                className="svc"
                data-active={i === active}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                {...rv()}
              >
                <span className="svc__rule" aria-hidden="true" />
                <span className="svc__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="svc__body">
                  <div className="svc__title">
                    <h3 className="h3">{item.name}</h3>
                    <span className="chip">{item.meta}</span>
                  </div>
                  <p>{item.body}</p>
                  <a
                    className="tlink"
                    href={`#${ANCHORS.inquiry}`}
                    onClick={(e) => preselect(e, SERVICE_PRESELECT[i] ?? {})}
                  >
                    <span>{services.cta}</span>
                    <Icon name="arrow" size={18} />
                  </a>
                  <Photo
                    k={SERVICE_PHOTOS[i] ?? FALLBACK_PHOTO}
                    alt={item.photoAlt}
                    sizes="(min-width: 640px) 560px, 100vw"
                    className="svc__photo"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="services__side">
          <div className="svc-frame">
            {services.items.map((item, i) => (
              <div
                key={item.name}
                className="svc-frame__slide"
                data-on={i === active}
                aria-hidden={i === active ? undefined : true}
              >
                <Photo k={SERVICE_PHOTOS[i] ?? FALLBACK_PHOTO} alt={item.photoAlt} sizes="460px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
