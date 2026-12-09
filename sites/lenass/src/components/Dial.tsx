"use client";

import { useId, useState } from "react";

export interface DialPart {
  name: string;
  tag: string;
  who: string;
  need: string;
  does: string;
}

interface Props {
  eyebrow: string;
  dialLabel: string;
  contactArc: string;
  needLabel: string;
  doesLabel: string;
  partsLabel: string;
  parts: DialPart[];
  contactName: string;
  contactBody: string;
  scaleNote: string;
  phoneTel: string;
  phoneDisplay: string;
}

/* Geometry. 24-hour face with noon at the top and midnight at the bottom; angles run clockwise from the top.
   The arc sizes are the usual parts of the day, not the company's schedule (flagged in HANDOFF). */
const VB = 680;
const C = VB / 2;
const R_ARC = 250;
const R_CONTACT = 298;
const R_TICK_OUT = 212;
const R_NUM = 184;

/** Hour ranges drawn per part (index = part order in content). The last one wraps past midnight. */
const RANGES: [number, number][] = [[7, 12], [12, 17], [17, 22], [22, 31]];
const COLORS = ["#9cc3e6", "#86bb4a", "#f0a45a", "#8a99e0"];
const GAP = 1.4;

const angle = (h: number): number => ((h - 12) / 24) * 360;
const polar = (a: number, r: number): [number, number] => {
  const rad = (a * Math.PI) / 180;
  return [C + r * Math.sin(rad), C - r * Math.cos(rad)];
};
const f = (n: number): string => n.toFixed(2);
const arcPath = (a1: number, a2: number, r: number): string => {
  const [x1, y1] = polar(a1, r);
  const [x2, y2] = polar(a2, r);
  return `M${f(x1)} ${f(y1)}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${f(x2)} ${f(y2)}`;
};

/**
 * Signature component "Ura čiščenja". Pick a part of the day (button or arc): the hand swings to it and one
 * short text says what a lokal / pisarna / trgovina needs then and what Lenass does. Without JavaScript the
 * `.dial__nojs` list shows all four texts (CSS `scripting: none`); reduced motion removes the swing.
 */
export function Dial(p: Props) {
  const uid = useId();
  const [active, setActive] = useState(0);
  const [rot, setRot] = useState(() => mid(0));

  const select = (i: number): void => {
    setActive(i);
    const target = mid(i);
    setRot((cur) => cur + ((((target - cur) % 360) + 540) % 360) - 180);
  };

  const cur = p.parts[active] ?? p.parts[0];
  if (!cur) return null;

  return (
    <div className="dial">
      <div className="dial__face">
        <svg viewBox={`0 0 ${VB} ${VB}`} role="img" aria-label={p.dialLabel} className="dial__svg">
          <defs>
            <path id={`${uid}-ctext`} d={arcPath(angle(8) + 1, angle(18) - 1, R_CONTACT + 14)} />
          </defs>

          <circle cx={C} cy={C} r={R_ARC + 40} className="dial__plate" />

          {/* thin outer arc: the contact window, clearly separate from the cleaning arcs */}
          <path d={arcPath(angle(8), angle(18), R_CONTACT)} className="dial__contact" />
          <text className="dial__ctext" dy="0">
            <textPath href={`#${uid}-ctext`} startOffset="50%" textAnchor="middle">{p.contactArc}</textPath>
          </text>

          {/* hour ticks and numerals */}
          {Array.from({ length: 24 }, (_, h) => {
            const major = h % 6 === 0;
            const [x1, y1] = polar(angle(h), R_TICK_OUT);
            const [x2, y2] = polar(angle(h), R_TICK_OUT - (major ? 14 : 7));
            return <line key={h} x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)} className={major ? "dial__tick dial__tick--major" : "dial__tick"} />;
          })}
          {[12, 18, 24, 6].map((h) => {
            const [x, y] = polar(angle(h), R_NUM);
            return (
              <text key={h} x={f(x)} y={f(y)} className="dial__num" textAnchor="middle" dominantBaseline="central">{h}</text>
            );
          })}

          {/* the four cleaning arcs */}
          {p.parts.map((part, i) => {
            const range = RANGES[i] ?? [0, 1];
            const d = arcPath(angle(range[0]) + GAP, angle(range[1]) - GAP, R_ARC);
            const isActive = i === active;
            const night = i === 3;
            return (
              <g key={part.name} className={isActive ? "dial__part is-active" : "dial__part"}>
                <path d={d} className="dial__arc" style={{ stroke: COLORS[i] }} data-night={night ? "" : undefined} />
                {night ? <path d={d} className="dial__dash" /> : null}
                <path d={d} className="dial__hit" onClick={() => select(i)} aria-hidden="true" />
              </g>
            );
          })}

          {/* hand */}
          <g className="dial__hand" style={{ transform: `rotate(${rot}deg)` }}>
            <line x1={C} y1={C - 120} x2={C} y2={C - R_ARC + 16} className="dial__needle" />
            <circle cx={C} cy={C - R_ARC} r="11" className="dial__knob" />
          </g>

          {/* centre */}
          <circle cx={C} cy={C} r="120" className="dial__core" />
          <path d={`M${C - 34} ${C + 52}C${C - 14} ${C + 36} ${C + 16} ${C + 34} ${C + 38} ${C + 42}`} className="dial__swoosh" />
          <text x={C} y={C - 12} textAnchor="middle" className="dial__eyebrow">{p.eyebrow}</text>
          <text x={C} y={C + 20} textAnchor="middle" className="dial__tag">{cur.tag}</text>
        </svg>
      </div>

      <div className="dial__side">
        <div className="dial__ui">
          <p className="dial__label" id={`${uid}-lbl`}>{p.partsLabel}</p>
          <div className="dial__buttons" role="group" aria-labelledby={`${uid}-lbl`}>
            {p.parts.map((part, i) => (
              <button
                key={part.name}
                type="button"
                className="dial__btn"
                aria-pressed={i === active}
                aria-controls={`${uid}-panel-${i}`}
                onClick={() => select(i)}
              >
                <span className="dial__dot" style={{ background: COLORS[i] }} aria-hidden="true" />
                <span>{part.name}</span>
              </button>
            ))}
          </div>

          <div className="dial__panels" aria-live="polite">
            {p.parts.map((part, i) => (
              <article key={part.name} id={`${uid}-panel-${i}`} className={i === active ? "dial__panel is-on" : "dial__panel"} style={{ borderColor: COLORS[i] }}>
                <PanelBody part={part} needLabel={p.needLabel} doesLabel={p.doesLabel} />
              </article>
            ))}
          </div>
        </div>

        {/* readable without JavaScript: every part in full */}
        <ul className="dial__nojs">
          {p.parts.map((part, i) => (
            <li key={part.name} className="dial__panel is-on" style={{ borderColor: COLORS[i] }}>
              <PanelBody part={part} needLabel={p.needLabel} doesLabel={p.doesLabel} />
            </li>
          ))}
        </ul>

        <div className="dial__window">
          <h3>{p.contactName}</h3>
          <p>
            {p.contactBody} <a href={`tel:${p.phoneTel}`}>{p.phoneDisplay}</a>
          </p>
          <p className="dial__note">{p.scaleNote}</p>
        </div>
      </div>
    </div>
  );
}

function mid(i: number): number {
  const r = RANGES[i] ?? [0, 1];
  return angle((r[0] + r[1]) / 2);
}

function PanelBody({ part, needLabel, doesLabel }: { part: DialPart; needLabel: string; doesLabel: string }) {
  return (
    <>
      <h3>{part.name}</h3>
      <p className="dial__who">{part.who}</p>
      <p>
        <strong>{needLabel}:</strong> {part.need}
      </p>
      <p>
        <strong>{doesLabel}:</strong> {part.does}
      </p>
    </>
  );
}
