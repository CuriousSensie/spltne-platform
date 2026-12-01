import type { CSSProperties } from "react";

interface Props {
  /** Width and height in px. */
  size?: number;
  className?: string;
  style?: CSSProperties;
}

/** The four-point sparkle: the recurring "result of care" shape. Inherits colour from `currentColor`. */
export function Glint({ size = 11, className, style }: Props) {
  return (
    <span className={className ? `glint ${className}` : "glint"} style={style} aria-hidden="true">
      <svg viewBox="-12 -12 24 24" width={size} height={size} focusable="false">
        <path
          d="M0 -11 C0.9 -3.6 3.6 -0.9 11 0 C3.6 0.9 0.9 3.6 0 11 C-0.9 3.6 -3.6 0.9 -11 0 C-3.6 -0.9 -0.9 -3.6 0 -11 Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
