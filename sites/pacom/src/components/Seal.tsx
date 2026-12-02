import { useId } from "react";

interface Props {
  /** Text that runs around the circle (content `hero.seal`). */
  text: string;
  alt: string;
  size?: number;
  /** Paper fill behind the ring, for sitting on top of a photo. */
  filled?: boolean;
  className?: string;
}

const RADIUS = 35;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Typographic seal: text on a circle, drawn in currentColor. Static, no rotation. */
export function Seal({ text, alt, size = 88, filled, className }: Props) {
  const id = useId();
  const path = `M50 50 m-${RADIUS} 0 a${RADIUS} ${RADIUS} 0 1 1 ${RADIUS * 2} 0 a${RADIUS} ${RADIUS} 0 1 1 -${RADIUS * 2} 0`;
  return (
    <svg
      className={`seal${className ? ` ${className}` : ""}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={alt}
    >
      <defs>
        <path id={id} d={path} />
      </defs>
      {filled ? <circle cx="50" cy="50" r="49" fill="var(--paper)" /> : null}
      <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="23" fill="none" stroke="currentColor" strokeWidth="1" />
      <text fill="currentColor" fontSize="10.4" fontWeight="650" letterSpacing=".4">
        <textPath href={`#${id}`} textLength={CIRCUMFERENCE - 1} lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
      <path d="M38.5 51.5l8 8 15-17" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
