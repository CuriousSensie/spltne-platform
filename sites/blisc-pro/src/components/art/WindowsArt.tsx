import { ArtFrame, Spark } from "./parts";

const COLS = [40, 150, 260];
const ROWS = [30, 90, 150, 210];

/** Okna in steklene površine: 3x4 panes, a diagonal reflection, a squeegee arc that cleared the left half. */
export function WindowsArt() {
  return (
    <ArtFrame>
      <defs>
        <clipPath id="art-windows-clip">
          {ROWS.flatMap((y) => COLS.map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="100" height="54" rx="2" />))}
        </clipPath>
      </defs>
      <g strokeWidth="1.5" vectorEffect="non-scaling-stroke">
        {ROWS.flatMap((y) =>
          COLS.map((x) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="100"
              height="54"
              rx="2"
              stroke={x < 200 ? "var(--on-navy-soft)" : "var(--navy-700)"}
              strokeOpacity={x < 200 ? 0.7 : 1}
              vectorEffect="non-scaling-stroke"
            />
          )),
        )}
      </g>
      <g clipPath="url(#art-windows-clip)">
        <path d="M150 0 H230 L110 300 H30 Z" fill="#fff" fillOpacity="0.1" />
        <path d="M260 0 H290 L170 300 H140 Z" fill="#fff" fillOpacity="0.06" />
      </g>
      <path d="M128 276 C150 170 220 96 330 22" stroke="var(--orange-500)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <Spark x={330} y={22} s={1.1} />
    </ArtFrame>
  );
}
