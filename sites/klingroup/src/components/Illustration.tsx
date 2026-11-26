export type IlloKind = "stairs" | "window" | "sofa" | "floor" | "desk";

/**
 * Custom line illustrations on the logo's single-stroke grid (240x180 viewBox).
 * Each path is normalised with pathLength=1 so the `.draw` class can animate it on scroll.
 */
const PATHS: Record<IlloKind, readonly string[]> = {
  stairs: [
    "M24 160H60V138H96V116H132V94H168V72H204V50H228",
    "M52 96L204 3",
    "M60 91V138",
    "M96 69V116",
    "M132 47V94",
    "M168 25V72",
    "M204 3V50",
  ],
  window: [
    "M52 20H188V150H52Z",
    "M120 20V150",
    "M52 86H188",
    "M60 32H112M60 42H112M60 52H112M60 62H112M60 72H112",
    "M40 158H200",
  ],
  sofa: [
    "M56 74Q56 50 80 50H160Q184 50 184 74V104",
    "M36 104H204V136H36Z",
    "M56 104V74M184 104V74",
    "M64 114L72 128M84 114L92 128M104 114L112 128M124 114L132 128M144 114L152 128M164 114L172 128",
    "M60 136V150M180 136V150",
  ],
  floor: [
    "M20 150L70 80H170L220 150Z",
    "M60 150L90 80M100 150L110 80M140 150L130 80M180 150L150 80",
    "M44 115H196M32 132H208",
    "M180 22V54M164 38H196M169 27L191 49M191 27L169 49",
  ],
  desk: [
    "M30 112H210",
    "M44 112V158M196 112V158",
    "M84 52H156V98H84Z",
    "M120 98V112M104 112H136",
    "M172 100Q190 100 190 124V158M170 158H204",
  ],
};

export function Illustration({ kind, className = "" }: { kind: IlloKind; className?: string }) {
  return (
    <svg className={`illo draw ${className}`} viewBox="0 0 240 180" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {PATHS[kind].map((d, i) => (
        <path key={d} d={d} pathLength={1} style={{ ["--n" as string]: i }} />
      ))}
    </svg>
  );
}
