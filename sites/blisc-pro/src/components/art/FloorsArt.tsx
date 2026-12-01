import { ArtFrame, Spark } from "./parts";

const STEP = 14;

/** Herringbone as short 45 degree strokes; strokes inside a diagonal band are "polished" (orange). Built once at module load. */
function build() {
  const base: string[] = [];
  const band: string[] = [];
  for (let r = -1; r * STEP < 320; r++) {
    for (let c = -1; c * STEP < 420; c++) {
      const x = c * STEP;
      const y = r * STEP;
      // Alternate direction every other cell and shift each row pair, which reads as a herringbone.
      const flip = (c + (r >> 1)) % 2 === 0;
      const d = flip ? `M${x} ${y} l9 9` : `M${x + 9} ${y} l-9 9`;
      const cx = x + 4.5;
      const cy = y + 4.5;
      const inBand = Math.abs(cx + cy * 0.9 - 330) < 36;
      (inBand ? band : base).push(d);
    }
  }
  return { base: base.join(" "), band: band.join(" ") };
}

const PATHS = build();

/** Talne obloge: herringbone with a polished diagonal band. */
export function FloorsArt() {
  return (
    <ArtFrame>
      <path d={PATHS.base} stroke="var(--navy-700)" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={PATHS.band} stroke="var(--orange-500)" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <Spark x={206} y={118} s={1.15} />
    </ArtFrame>
  );
}
