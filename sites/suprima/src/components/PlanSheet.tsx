"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { TickIcon } from "./Icons";

export interface PlanGroup {
  name: string;
  lead: string;
  items: { name: string; body: string }[];
}

interface Props {
  sheetLabel: string;
  progressOf: string;
  progressDone: string;
  groups: PlanGroup[];
}

const TICK_MS = 420;

/**
 * Signature component: pick a frequency, the real checklist for it ticks itself off.
 * Server render and no-JS show everything ticked; once the section is in view the ticks play.
 * Reduced motion: no animation, everything stays ticked.
 */
export function PlanSheet({ sheetLabel, progressOf, progressDone, groups }: Props) {
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [armed, setArmed] = useState(false);
  const group = groups[active] ?? groups[0];
  const total = group?.items.length ?? 0;
  const [done, setDone] = useState(total);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setArmed(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!armed) return;
    setDone(0);
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setDone(n);
      if (n >= total) window.clearInterval(id);
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [armed, active, total]);

  const select = (i: number): void => {
    setActive(i);
    if (!armed) setArmed(true);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number): void => {
    const last = groups.length - 1;
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  if (!group) return null;

  return (
    <div className="plan" ref={root}>
      <div className="plan__tabs" role="tablist" aria-label={sheetLabel} aria-orientation="vertical">
        {groups.map((g, i) => (
          <button
            key={g.name}
            ref={(el) => { tabs.current[i] = el; }}
            id={`${uid}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${uid}-panel`}
            tabIndex={i === active ? 0 : -1}
            className="plan__tab"
            onClick={() => select(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="plan__tabname">{g.name}</span>
            <span className="plan__tablead">{g.lead}</span>
          </button>
        ))}
      </div>

      <div className="sheet" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${active}`}>
        <div className="sheet__head">
          <p className="sheet__label">{sheetLabel}: {group.name}</p>
          <p className="sheet__count" aria-live="polite">
            {done} {progressOf} {total} {progressDone}
          </p>
          <div className="sheet__bar" aria-hidden="true">
            <span style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
          </div>
        </div>
        <p className="sheet__lead">{group.lead}</p>
        <ul className="sheet__list">
          {group.items.map((item, i) => (
            <li key={`${active}-${item.name}`} className={i < done ? "task is-done" : "task"}>
              <span className="task__box"><TickIcon /></span>
              <span className="task__text">
                <strong>{item.name}</strong>
                <span>{item.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
