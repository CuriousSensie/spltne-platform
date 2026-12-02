import type { CSSProperties } from "react";

/** Typed helper for custom properties in inline styles, e.g. `vars({ "--d": "80ms" })`. */
export function vars(values: Record<`--${string}`, string | number>): CSSProperties {
  return values as CSSProperties; // React's CSSProperties has no index signature for custom properties
}

/** Reveal stagger: 80 ms per step. */
export const stagger = (i: number): CSSProperties => vars({ "--d": `${i * 80}ms` });
