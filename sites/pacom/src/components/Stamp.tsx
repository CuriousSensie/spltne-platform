import type { ReactNode } from "react";

/** Rubber-stamp label. The landing animation lives in CSS (`.stamp`, `.is-landed`), the final state is the default. */
export function Stamp({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={`stamp${className ? ` ${className}` : ""}`}>{children}</span>;
}
