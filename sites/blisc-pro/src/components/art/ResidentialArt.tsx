import { ArtFrame, Spark } from "./parts";

const COLS = [112, 180, 248];
const ROWS = [126, 154, 182, 210];

/** Stanovanjski objekti: a facade with a roofline, a 3x4 window grid and one lit window. */
export function ResidentialArt() {
  return (
    <ArtFrame>
      <g stroke="var(--on-navy-soft)" strokeOpacity="0.5" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M70 112 L200 36 L330 112" vectorEffect="non-scaling-stroke" />
        <path d="M268 74 V48 H290 V88" vectorEffect="non-scaling-stroke" />
        <path d="M86 112 V244 M314 112 V244" vectorEffect="non-scaling-stroke" />
      </g>
      <g stroke="var(--navy-700)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M60 244 H340 M72 254 H328 M84 264 H316" vectorEffect="non-scaling-stroke" />
        {ROWS.flatMap((y, r) =>
          COLS.map((x, c) =>
            r === 1 && c === 1 ? null : <rect key={`${r}-${c}`} x={x} y={y} width="40" height="20" rx="2" vectorEffect="non-scaling-stroke" />,
          ),
        )}
      </g>
      <rect x="180" y="154" width="40" height="20" rx="2" fill="var(--orange-500)" fillOpacity="0.9" />
      <Spark x={222} y={154} s={0.9} />
    </ArtFrame>
  );
}
