import type { CSSProperties } from "react";

/** Spread onto an element to reveal it on scroll (see RevealObserver). `i` staggers siblings, max 6. */
export function rv(i = 0): { "data-reveal": string; style: CSSProperties } {
  return { "data-reveal": "", style: { ["--i" as string]: Math.min(Math.max(i, 0), 5) } as CSSProperties };
}
