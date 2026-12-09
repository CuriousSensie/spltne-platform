"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { PAIRS_BY_STOP } from "@/lib/media";
import type { Content } from "@/lib/types";
import { ArrowIcon, Sparkle } from "./Icons";
import { Building, SceneFacade, SceneSolar } from "./Scenes";
import { Slider } from "./Slider";

type Props = { e: Content["explorer"] };

/** Vertical centre of each stop on the 560-high drawing, in percent. */
const STOP_Y = [17, 34, 59, 78, 93];
const SCENES = [SceneSolar, SceneFacade];

/**
 * Signature component "Kje vse čistimo" (from roof to floor): a drawn building cross-section with five stops.
 * Pick a stop; the plumb line descends to it and the panel shows NČS's own wording plus the evidence:
 * a real before/after slider where real photos exist, a labelled drawing where they do not.
 * No JavaScript: the first stop is rendered. Reduced motion: no transitions.
 */
export function Explorer({ e }: Props) {
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [pairIdx, setPairIdx] = useState(0);
  const [armed, setArmed] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const last = e.stops.length - 1;
  const stop = e.stops[active] ?? e.stops[0];
  const pairs = PAIRS_BY_STOP[active] ?? [];
  const Scene = SCENES[active];

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setArmed(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((x) => x.isIntersecting)) {
          setArmed(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const select = (i: number): void => {
    setActive(i);
    setPairIdx(0);
    setArmed(true);
  };
  const onKey = (ev: KeyboardEvent<HTMLButtonElement>, i: number): void => {
    let next = i;
    if (ev.key === "ArrowDown" || ev.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (ev.key === "Home") next = 0;
    else if (ev.key === "End") next = last;
    else return;
    ev.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  if (!stop) return null;
  const pair = pairs[pairIdx] ?? pairs[0];
  const meta = stop.pairs[pairIdx] ?? stop.pairs[0];
  const reach = armed ? (STOP_Y[active] ?? 0) : 0;

  return (
    <div className="ex" ref={root}>
      <div className="ex__figwrap">
        <div className="ex__fig">
          <Building active={active as 0 | 1 | 2 | 3 | 4} />
          <div className="ex__line" aria-hidden="true">
            <span style={{ height: `${reach}%` }} />
          </div>
          <div className="ex__tabs" role="tablist" aria-label={e.tabsLabel} aria-orientation="vertical">
            {e.stops.map((s, i) => (
              <button
                key={s.name}
                ref={(el) => { tabs.current[i] = el; }}
                id={`${uid}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`${uid}-panel`}
                tabIndex={i === active ? 0 : -1}
                className={i === active ? "stop is-on" : "stop"}
                style={{ ["--y" as string]: `${STOP_Y[i] ?? 0}%` }}
                onClick={() => select(i)}
                onKeyDown={(ev) => onKey(ev, i)}
              >
                <span className="stop__num">{i + 1}</span>
                <span className="stop__name">{s.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={pair && meta ? "ex__panel ex__panel--pair" : "ex__panel ex__panel--scene"} role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${active}`}>
        <div className="ex__media">
          {pair && meta ? (
            <>
              <Slider
                key={`${active}-${pairIdx}`}
                before={pair.before}
                after={pair.after}
                altBefore={meta.altBefore}
                altAfter={meta.altAfter}
                label={e.sliderLabel}
                beforeLabel={e.before}
                afterLabel={e.after}
              />
              <p className="ex__caption">{meta.caption}</p>
              {pairs.length > 1 ? (
                <ul className="ex__thumbs" aria-label={e.pairsLabel}>
                  {pairs.map((p, i) => (
                    <li key={stop.pairs[i]?.caption ?? i}>
                      <button
                        type="button"
                        className={i === pairIdx ? "thumb is-on" : "thumb"}
                        aria-label={stop.pairs[i]?.caption}
                        aria-pressed={i === pairIdx}
                        onClick={() => setPairIdx(i)}
                      >
                        <Image src={p.after} alt="" width={96} height={64} sizes="96px" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          ) : Scene ? (
            <figure className="ex__scene">
              <Scene />
              <figcaption className="tag">
                <Sparkle className="spark" />
                {e.drawnTag}
              </figcaption>
              <span className="sr">{stop.sceneAlt}</span>
            </figure>
          ) : null}
        </div>
        <div className="ex__text">
          <h3>{stop.title}</h3>
          <p className="ex__lead">{stop.lead}</p>
          <p className="ex__label">{e.servicesLabel}</p>
          <ul className="ex__items">
            {stop.items.map((it) => (
              <li key={it.name}>
                <strong>{it.name}</strong>
                <span>{it.body}</span>
              </li>
            ))}
          </ul>
          <div className="ex__nav">
            <button type="button" className="navbtn" aria-label={e.prev} onClick={() => select(active === 0 ? last : active - 1)}>
              <ArrowIcon dir="left" />
            </button>
            <button type="button" className="navbtn" aria-label={e.next} onClick={() => select(active === last ? 0 : active + 1)}>
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
