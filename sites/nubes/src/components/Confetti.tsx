/** The logo's confetti squares as a decorative scatter. `set` picks a layout; positions are percentages. */
const SETS = {
  hero: [
    { x: 4, y: 8, s: 16, r: 18, c: "grape" }, { x: 93, y: 4, s: 22, r: -14, c: "tang" }, { x: 97, y: 52, s: 14, r: 24, c: "leaf" },
    { x: 2, y: 62, s: 20, r: -20, c: "cocoa" }, { x: 88, y: 94, s: 18, r: 12, c: "grape" }, { x: 12, y: 96, s: 12, r: 30, c: "leaf" },
  ],
  band: [
    { x: 3, y: 18, s: 18, r: 16, c: "tang" }, { x: 96, y: 28, s: 24, r: -18, c: "leaf" }, { x: 90, y: 80, s: 14, r: 22, c: "grape" },
    { x: 8, y: 84, s: 12, r: -26, c: "cocoa" },
  ],
} as const;

export function Confetti({ set }: { set: keyof typeof SETS }) {
  return (
    <span className="confetti" aria-hidden="true">
      {SETS[set].map((d, i) => (
        <i key={i} className={`cf cf--${d.c}`} style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, transform: `rotate(${d.r}deg)` }} />
      ))}
    </span>
  );
}
