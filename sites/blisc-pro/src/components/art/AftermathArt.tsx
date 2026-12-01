import { ArtFrame, Spark } from "./parts";

const VERTICALS = [34, 82, 130, 178];

/** Po gradnji, selitvi in nesrečah: scaffold on the left, the right half clean and empty. */
export function AftermathArt() {
  return (
    <ArtFrame>
      <g stroke="var(--navy-700)" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke">
        {VERTICALS.map((x) => (
          <path key={x} d={`M${x} 40 V268`} vectorEffect="non-scaling-stroke" />
        ))}
        {[40, 104, 168, 232].map((y) => (
          <path key={y} d={`M34 ${y} H178`} vectorEffect="non-scaling-stroke" />
        ))}
        {[0, 1, 2].flatMap((i) =>
          [0, 1, 2].map((j) => {
            const x = VERTICALS[i]!;
            const y = 40 + j * 64;
            return (
              <path key={`${i}-${j}`} d={(i + j) % 2 === 0 ? `M${x} ${y} L${x + 48} ${y + 64}` : `M${x + 48} ${y} L${x} ${y + 64}`} vectorEffect="non-scaling-stroke" />
            );
          }),
        )}
      </g>
      <path
        d="M222 200 L300 116 L378 200 M338 160 V132 H356 V182"
        stroke="var(--on-navy-soft)"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <Spark x={300} y={160} s={1.3} />
    </ArtFrame>
  );
}
