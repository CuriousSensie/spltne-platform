"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { STOP_PHOTOS } from "@/lib/media";
import type { Content } from "@/lib/types";
import { CheckIcon, UpDownIcon } from "./Icons";
import { Facade } from "./Facade";

type Props = { e: Content["lift"] };

/** Drawing units (viewBox 360 x 540): platform floor for each level, and the vertical centre of each label. */
const FLOOR_Y = [530, 468, 300, 62];
const LABEL_Y = [506, 436, 262, 70];
const SVG_H = 540;
const MIN_Y = FLOOR_Y[3] ?? 62;
const MAX_Y = FLOOR_Y[0] ?? 530;

function nearest(y: number): number {
  let best = 0;
  let bestD = Infinity;
  FLOOR_Y.forEach((f, i) => {
    const d = Math.abs(f - y);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  });
  return best;
}

/**
 * Signature component "Dvigalo": a drawn facade with a work platform. Drag the platform (or use the arrow keys, or
 * pick a level on the left); the windows below the platform turn clean, and the panel shows the company's own
 * task list for that height next to a real job photo. Without JavaScript the top level is rendered.
 * Reduced motion: no transitions and no idle nudge (CSS).
 */
export function Lift({ e }: Props) {
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const draw = useRef<HTMLDivElement>(null);
  const grab = useRef(0);
  const [active, setActive] = useState(3);
  const [dragY, setDragY] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);
  const last = e.stops.length - 1;
  const stop = e.stops[active] ?? e.stops[last];
  const floorY = dragY ?? FLOOR_Y[active] ?? MIN_Y;

  const select = (i: number): void => {
    setActive(i);
    setTouched(true);
  };

  const toSvgY = (clientY: number): number => {
    const r = draw.current?.getBoundingClientRect();
    if (!r || r.height === 0) return floorY;
    return ((clientY - r.top) / r.height) * SVG_H;
  };

  const onDown = (ev: PointerEvent<HTMLDivElement>): void => {
    ev.currentTarget.setPointerCapture(ev.pointerId);
    grab.current = toSvgY(ev.clientY) - floorY;
    setDragY(floorY);
    setTouched(true);
  };
  const onMove = (ev: PointerEvent<HTMLDivElement>): void => {
    if (dragY === null) return;
    const y = Math.min(MAX_Y, Math.max(MIN_Y, toSvgY(ev.clientY) - grab.current));
    setDragY(y);
    setActive(nearest(y));
  };
  const onUp = (): void => setDragY(null);

  const onLiftKey = (ev: KeyboardEvent<HTMLDivElement>): void => {
    let next = active;
    if (ev.key === "ArrowUp" || ev.key === "ArrowRight") next = Math.min(last, active + 1);
    else if (ev.key === "ArrowDown" || ev.key === "ArrowLeft") next = Math.max(0, active - 1);
    else if (ev.key === "Home") next = 0;
    else if (ev.key === "End") next = last;
    else return;
    ev.preventDefault();
    select(next);
  };

  const onTabKey = (ev: KeyboardEvent<HTMLButtonElement>, i: number): void => {
    let next = i;
    if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") next = Math.min(last, i + 1);
    else if (ev.key === "ArrowDown" || ev.key === "ArrowRight") next = Math.max(0, i - 1);
    else if (ev.key === "Home") next = last;
    else if (ev.key === "End") next = 0;
    else return;
    ev.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  if (!stop) return null;

  return (
    <div className="lift">
      <div className="lift__stage">
        <p className="lift__hint">
          <UpDownIcon />
          {e.hint}
        </p>
        <div className="lift__rig">
          <div className="lift__labels" role="tablist" aria-label={e.tabsLabel} aria-orientation="vertical">
            {e.stops.map((s, i) => (
              <button
                key={s.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`${uid}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`${uid}-panel`}
                tabIndex={i === active ? 0 : -1}
                className={i === active ? "lvl is-on" : "lvl"}
                style={{ ["--ly" as string]: LABEL_Y[i] }}
                onClick={() => select(i)}
                onKeyDown={(ev) => onTabKey(ev, i)}
              >
                <span className="lvl__n">{i + 1}</span>
                <span className="lvl__t">{s.name}</span>
              </button>
            ))}
          </div>
          <div className={dragY === null ? "lift__draw" : "lift__draw is-drag"} ref={draw} style={{ ["--fy" as string]: floorY }}>
            <Facade clean={false} />
            <div className="lift__clean">
              <Facade clean />
            </div>
            <div
              className={touched ? "lift__car" : "lift__car is-idle"}
              role="slider"
              tabIndex={0}
              aria-label={e.liftLabel}
              aria-orientation="vertical"
              aria-valuemin={1}
              aria-valuemax={e.stops.length}
              aria-valuenow={active + 1}
              aria-valuetext={stop.name}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onKeyDown={onLiftKey}
            >
              <svg viewBox="0 0 96 64" aria-hidden="true" focusable="false">
                <path d="M4 44 V8 M92 44 V8 M4 8 H92 M4 26 H92" stroke="#c2d934" strokeWidth="8" fill="none" strokeLinecap="square" />
                <path d="M4 44 V8 M92 44 V8 M4 8 H92 M4 26 H92" stroke="#0b3a29" strokeWidth="3" fill="none" strokeLinecap="square" />
                <path d="M44 30 L68 12" stroke="#0b3a29" strokeWidth="8" strokeLinecap="round" />
                <path d="M44 30 L68 12" stroke="#fbfbf7" strokeWidth="4" strokeLinecap="round" />
                <circle cx="36" cy="17" r="7" fill="#fbfbf7" stroke="#0b3a29" strokeWidth="2.500" />
                <path d="M26 44 V29 Q36 22 46 29 V44 Z" fill="#fbfbf7" stroke="#0b3a29" strokeWidth="2.500" strokeLinejoin="round" />
                <path d="M62 6 L74 18 M58 14 L78 12" stroke="#0b3a29" strokeWidth="3.500" strokeLinecap="round" />
                <rect x="2" y="44" width="92" height="17" fill="#c2d934" stroke="#0b3a29" strokeWidth="3" />
                <path d="M12 52.500 H30 M50 52.500 H72" stroke="#0b3a29" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="lift__panel" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${active}`}>
        <div className="lift__photos">
          {e.stops.map((s, i) => {
            const photo = STOP_PHOTOS[i];
            return photo ? (
              <Image
                key={s.name}
                src={photo}
                alt={i === active ? s.photoAlt : ""}
                aria-hidden={i === active ? undefined : true}
                className={i === active ? "is-on" : undefined}
                fill
                sizes="(max-width: 960px) 92vw, 640px"
              />
            ) : null;
          })}
          <span className="tag">
            {active + 1}/{e.stops.length} {stop.name}
          </span>
        </div>
        <div className="lift__text" key={stop.name}>
          <h3>{stop.title}</h3>
          <p className="lift__lead">{stop.lead}</p>
          <p className="lift__label">{e.itemsLabel}</p>
          <ul className="lift__items">
            {stop.items.map((it) => (
              <li key={it.name}>
                <CheckIcon />
                <span>
                  <strong>{it.name}</strong> {it.body}
                </span>
              </li>
            ))}
          </ul>
          <p className="lift__freq">
            <span>{e.freqLabel}</span> {stop.freq}
          </p>
        </div>
      </div>
    </div>
  );
}
