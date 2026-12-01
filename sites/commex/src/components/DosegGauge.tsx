import { GAUGE, MAX_HEIGHT, gaugeY } from "@/data/doseg";

interface Props {
  unit: string;
  /** Flag text per step (content `doseg.steps[].badge`). */
  badges: string[];
  /** "full": silhouettes + ruler (desktop). "ruler": ruler, numerals and marker only (mobile). */
  variant: "full" | "ruler";
}

const { rulerX } = GAUGE;
const METRES = Array.from({ length: MAX_HEIGHT + 1 }, (_, m) => m);

/** Window grid for a silhouette: cols × rows of small outlined rectangles. */
function windows(x: number, y: number, w: number, h: number, cols: number, rowGap: number) {
  const out: { key: string; x: number; y: number }[] = [];
  const cellW = w / cols;
  for (let r = 0; y + r * rowGap + 8 < y + h - 6; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      out.push({ key: `${r}-${c}`, x: x + c * cellW + cellW / 2 - 3, y: y + 8 + r * rowGap });
    }
  }
  return out;
}

const OFFICE_WINDOWS = windows(76, gaugeY(15), 58, 15 * GAUGE.unitsPerMetre, 3, 28);
const TOWER_WINDOWS = windows(144, gaugeY(40) + 14, 40, 40 * GAUGE.unitsPerMetre - 14, 2, 28);

/**
 * The Višinomer drawing: 14 user units per metre, 0 m at y = 600, 40 m at y = 40. Purely decorative (aria-hidden):
 * every number is also in the step text. State comes from `data-active` / `--h` on the section, set by DosegSection.
 */
export function DosegGauge({ unit, badges, variant }: Props) {
  const full = variant === "full";
  return (
    <svg
      className={`gauge gauge--${variant}`}
      viewBox={full ? "0 0 240 640" : "172 0 68 640"}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      {full ? (
        <>
          {/* hall, 5 m */}
          <g className="g-line g-hall">
            <rect x="16" y={gaugeY(5)} width="50" height={5 * GAUGE.unitsPerMetre} />
            <path d={`M16 ${gaugeY(5) + 8}h50M30 600v-26h22v26`} />
          </g>
          {/* office block, 15 m */}
          <g className="g-line g-office">
            <rect x="76" y={gaugeY(15)} width="58" height={15 * GAUGE.unitsPerMetre} />
            {OFFICE_WINDOWS.map((w) => (
              <rect key={w.key} x={w.x} y={w.y} width="6" height="10" />
            ))}
          </g>
          {/* telescopic pole to 12 m */}
          <path className="g-line g-aux g-pole" d={`M66 600L98 ${gaugeY(12)}`} />
          {/* platform box at 15 m */}
          <g className="g-line g-aux g-platform">
            <rect x="96" y={gaugeY(15) - 9} width="24" height="9" />
            <path d={`M100 ${gaugeY(15) - 9}v-6h16v6`} />
          </g>
          {/* tower, 40 m */}
          <g className="g-line g-tower">
            <rect x="144" y={gaugeY(40) + 12} width="40" height={40 * GAUGE.unitsPerMetre - 12} />
            {TOWER_WINDOWS.map((w) => (
              <rect key={w.key} x={w.x} y={w.y} width="6" height="10" />
            ))}
          </g>
          {/* roof zig-zag and solar hatch */}
          <g className="g-line g-roof">
            <path d={`M144 ${gaugeY(40) + 12}L154 ${gaugeY(40)}L164 ${gaugeY(40) + 12}L174 ${gaugeY(40)}L184 ${gaugeY(40) + 12}`} />
            <path className="g-solar" d={`M148 ${gaugeY(40) + 10}l5-8M156 ${gaugeY(40) + 10}l5-8M164 ${gaugeY(40) + 10}l5-8M172 ${gaugeY(40) + 10}l5-8`} />
          </g>
          {/* lifting basket + HIAB boom */}
          <g className="g-line g-aux g-basket">
            <rect x="126" y={gaugeY(40) - 4} width="16" height="12" />
            <path d={`M139 ${gaugeY(40) + 8}V588`} />
            <rect x="127" y="588" width="24" height="12" />
          </g>
        </>
      ) : null}

      {/* ground */}
      <line className="g-ground" x1={full ? 0 : 172} x2="240" y1={GAUGE.groundY} y2={GAUGE.groundY} />

      {/* ruler */}
      <line className="g-ruler" x1={rulerX} x2={rulerX} y1={gaugeY(MAX_HEIGHT)} y2={GAUGE.groundY} />
      {METRES.map((m) => {
        const major = m % 5 === 0;
        return (
          <g key={m}>
            <line className={major ? "g-tick g-tick--major" : "g-tick"} x1={rulerX} x2={rulerX + (major ? 12 : 4)} y1={gaugeY(m)} y2={gaugeY(m)} />
            {major ? (
              <text className="g-num" x={rulerX + 16} y={gaugeY(m) + 3.5}>
                {m}
              </text>
            ) : null}
          </g>
        );
      })}
      <text className="g-unit" x={rulerX + 16} y={gaugeY(MAX_HEIGHT) - 12}>
        {unit}
      </text>

      {/* marker: moves with --h (metres) */}
      <g className="g-marker">
        <line className="g-marker__line" x1={full ? 0 : 172} x2={rulerX} y1={GAUGE.groundY} y2={GAUGE.groundY} />
        <rect className="g-flag" x={rulerX} y={GAUGE.groundY - 11} width="44" height="22" rx="2" />
        {badges.map((badge, i) => (
          <text key={badge + i} className="g-flag-t" data-i={i} x={rulerX + 22} y={GAUGE.groundY + 4} textAnchor="middle">
            {badge}
          </text>
        ))}
      </g>
    </svg>
  );
}
