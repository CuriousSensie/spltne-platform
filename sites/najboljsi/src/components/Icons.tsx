import { useId } from "react";

interface IconProps {
  className?: string;
}

/** Decorative only: every icon is hidden from assistive tech. */
export function PhoneIcon({ className }: IconProps) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.800 12 21 12 21z" />
      <circle cx="12" cy="9.500" r="2.500" />
    </svg>
  );
}

export function ArrowIcon({ className, dir = "right" }: IconProps & { dir?: "left" | "right" }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** The 4-point sparkle from the NČS logo. */
export function Sparkle({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c.9 7.300 4.700 11.100 12 12-7.300.9-11.100 4.700-12 12-.9-7.300-4.700-11.100-12-12C7.300 11.100 11.100 7.300 12 0z" />
    </svg>
  );
}

const DRIPS: { x: number; len: number; dot?: number }[] = [
  { x: 9, len: 30, dot: 44 }, { x: 31, len: 17 }, { x: 53, len: 36 }, { x: 75, len: 22, dot: 40 }, { x: 97, len: 14 },
  { x: 119, len: 33 }, { x: 141, len: 20, dot: 36 }, { x: 163, len: 38, dot: 52 }, { x: 185, len: 16 }, { x: 207, len: 27 },
];
const TILE = 230;
const DRIP_H = 58;

/**
 * The drip bar from the NČS logo, as a repeating strip. Colour comes from `currentColor`.
 * Hang it from the bottom edge of a section (or the top edge of a photo) so the colour runs into what follows.
 */
export function Drip({ className }: IconProps) {
  const id = useId();
  return (
    <svg className={className} width="100%" height={DRIP_H} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMin slice">
      <defs>
        <pattern id={id} width={TILE} height={DRIP_H} patternUnits="userSpaceOnUse">
          <rect width={TILE} height="14" fill="currentColor" />
          {DRIPS.map((d) => (
            <g key={d.x}>
              <line x1={d.x} y1="8" x2={d.x} y2={8 + d.len} stroke="currentColor" strokeWidth="13" strokeLinecap="round" />
              {d.dot ? <circle cx={d.x} cy={d.dot + 8} r="5.500" fill="currentColor" /> : null}
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
