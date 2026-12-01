/** Shared bits of the six service panels (400x300 viewBox). Decorative only. */

export const SPARKLE_PATH =
  "M0 -11 C0.9 -3.6 3.6 -0.9 11 0 C3.6 0.9 0.9 3.6 0 11 C-0.9 3.6 -3.6 0.9 -11 0 C-3.6 -0.9 -0.9 -3.6 0 -11 Z";

/** One sparkle at (x, y); `s` is the scale (1 = 22 units wide). */
export function Spark({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className="art__spark">
      <path d={SPARKLE_PATH} fill="var(--orange-300)" />
    </g>
  );
}

export function ArtFrame({ children }: { children: React.ReactNode }) {
  return (
    <svg className="art" viewBox="0 0 400 300" fill="none" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  );
}
