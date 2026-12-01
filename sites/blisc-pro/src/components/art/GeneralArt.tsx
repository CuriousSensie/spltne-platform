import { ArtFrame, Spark } from "./parts";

const RADII = [34, 64, 94, 124, 154, 184];
const CX = 200;
const CY = 262;
const ORANGE = 3; // index of the passage that is "done" (the middle one of six)

/** Generalna čiščenja: six concentric floor-machine passes, one of them orange, sparkles at both ends. */
export function GeneralArt() {
  return (
    <ArtFrame>
      {RADII.map((r, i) => (
        <path
          key={r}
          d={`M${CX - r} ${CY} A${r} ${r} 0 0 1 ${CX + r} ${CY}`}
          stroke={i === ORANGE ? "var(--orange-500)" : "var(--navy-700)"}
          strokeWidth={i === ORANGE ? 2.5 : 1.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path d="M16 262 H384" stroke="var(--navy-700)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <Spark x={CX - RADII[ORANGE]!} y={CY} s={1} />
      <Spark x={CX + RADII[ORANGE]!} y={CY} s={0.8} />
    </ArtFrame>
  );
}
