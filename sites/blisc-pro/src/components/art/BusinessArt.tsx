import { ArtFrame, Spark } from "./parts";

const ROWS = [44, 96, 148, 200];
const COLS = [34, 118, 202, 286];

/** Poslovni prostori: top-down office grid; one desk is clean (orange). */
export function BusinessArt() {
  return (
    <ArtFrame>
      <g stroke="var(--navy-700)" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
        {ROWS.flatMap((y, r) =>
          COLS.map((x, c) =>
            r === 2 && c === 2 ? null : <rect key={`${r}-${c}`} x={x} y={y} width="78" height="32" rx="3" vectorEffect="non-scaling-stroke" />,
          ),
        )}
      </g>
      <path d="M136 134 a13 13 0 0 0 26 0" stroke="var(--on-navy-soft)" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d="M20 256 H380" stroke="var(--navy-700)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <rect x="202" y="148" width="78" height="32" rx="3" fill="var(--orange-500)" />
      <Spark x={280} y={148} s={1.1} />
    </ArtFrame>
  );
}
