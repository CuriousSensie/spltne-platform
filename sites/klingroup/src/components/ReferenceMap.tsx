"use client";

import { useState } from "react";
import { SLOVENIA } from "@/data/slovenia";

export interface MapPinData {
  name: string;
  count: number;
  names: readonly string[];
  dim?: boolean;
}

interface Props {
  pins: readonly MapPinData[];
  aria: string;
  clientsAt: string;
  active?: string | null;
  /** When given, pins are buttons-in-links that toggle selection instead of navigating. */
  onSelect?: (name: string | null) => void;
  /** Page the pins link to (`?kraj=<place>` is appended); also the no-JS behaviour. Empty string = same page. */
  hrefBase: string;
  showTip?: boolean;
  showLabels?: boolean;
  /** Place name of the headquarters: draws a pulsing ring and, with `rays`, lines to every other pin. */
  hq?: string;
  rays?: boolean;
}

/** Label offsets (viewBox units) so the Koroška cluster does not overprint. */
const LABEL: Record<string, { dx: number; dy: number; anchor: "start" | "middle" | "end"; leader?: boolean }> = {
  Prevalje: { dx: -30, dy: -40, anchor: "end", leader: true },
  "Ravne na Koroškem": { dx: 2, dy: -58, anchor: "middle", leader: true },
  "Slovenj Gradec": { dx: 34, dy: -40, anchor: "start", leader: true },
  Velenje: { dx: 13, dy: 5, anchor: "start" },
  Ruše: { dx: -2, dy: 24, anchor: "middle" },
  Maribor: { dx: 13, dy: -7, anchor: "start" },
  Celje: { dx: 13, dy: 5, anchor: "start" },
  "Nova Gorica": { dx: 13, dy: 5, anchor: "start" },
  Ljubljana: { dx: 13, dy: 5, anchor: "start" },
};

export function ReferenceMap({ pins, aria, clientsAt, active = null, onSelect, hrefBase, showTip = true, showLabels = true, hq, rays = false }: Props) {
  const [hover, setHover] = useState<string | null>(null);
  const shown = hover ?? active;
  const tipPin = pins.find((p) => p.name === shown);
  const tipAt = tipPin ? SLOVENIA.pins[tipPin.name] : undefined;

  return (
    <div className="map">
      <svg viewBox={`0 0 ${SLOVENIA.width} ${SLOVENIA.height}`} role="group" aria-label={aria}>
        <path className="map__land" d={SLOVENIA.path} />
        {hq && SLOVENIA.pins[hq] ? (
          <>
            {rays
              ? pins
                  .filter((p) => p.name !== hq && SLOVENIA.pins[p.name])
                  .map((p) => {
                    const a = SLOVENIA.pins[hq];
                    const b = SLOVENIA.pins[p.name];
                    if (!a || !b) return null;
                    const mx = (a.x + b.x) / 2;
                    const my = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * 0.18;
                    return <path key={p.name} className="map__ray" d={`M${a.x} ${a.y}Q${mx} ${my} ${b.x} ${b.y}`} />;
                  })
              : null}
            <circle className="map__hq-pulse" cx={SLOVENIA.pins[hq]?.x} cy={SLOVENIA.pins[hq]?.y} r={6} />
            <circle className="map__hq" cx={SLOVENIA.pins[hq]?.x} cy={SLOVENIA.pins[hq]?.y} r={10} />
          </>
        ) : null}
        {pins.map((p) => {
          const at = SLOVENIA.pins[p.name];
          if (!at) return null;
          const label = LABEL[p.name] ?? { dx: 12, dy: 5, anchor: "start" as const };
          const isActive = shown === p.name;
          return (
            <a
              key={p.name}
              className="map__pin"
              href={`${hrefBase}?kraj=${encodeURIComponent(p.name)}`}
              data-active={isActive}
              aria-label={`${p.name}: ${p.count}`}
              aria-current={active === p.name ? "true" : undefined}
              style={{ opacity: p.dim ? 0.3 : 1 }}
              onMouseEnter={() => setHover(p.name)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(p.name)}
              onBlur={() => setHover(null)}
              onClick={(e) => {
                if (!onSelect) return;
                e.preventDefault();
                onSelect(active === p.name ? null : p.name);
              }}
            >
              <circle cx={at.x} cy={at.y} r={15} fill="transparent" />
              <circle className="halo" cx={at.x} cy={at.y} r={13} />
              <circle className="dot" cx={at.x} cy={at.y} r={5} />
              {showLabels && label.leader ? (
                <line className="map__leader" x1={at.x} y1={at.y} x2={at.x + label.dx} y2={at.y + label.dy + 4} />
              ) : null}
              {showLabels ? (
                <text className="map__label" x={at.x + label.dx} y={at.y + label.dy} textAnchor={label.anchor}>
                  {p.name}
                </text>
              ) : null}
            </a>
          );
        })}
      </svg>
      {showTip && tipPin && tipAt ? (
        <div
          className="map__tip"
          role="status"
          style={{ left: `${(tipAt.x / SLOVENIA.width) * 100}%`, top: `${(tipAt.y / SLOVENIA.height) * 100}%` }}
        >
          <strong>{tipPin.name}</strong>
          <span className="small" style={{ color: "inherit", opacity: 0.8 }}>
            {clientsAt}
          </span>
          <ul>
            {tipPin.names.slice(0, 6).map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
