import type { ReactNode } from "react";
import { Glint } from "./Glint";

/** Sparkle plus a caps label. The sparkle pops once when the eyebrow scrolls into view. */
export function Eyebrow({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <p className="eyebrow" id={id} data-reveal>
      <Glint size={11} />
      <span>{children}</span>
    </p>
  );
}
