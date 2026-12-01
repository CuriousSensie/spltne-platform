import { vars } from "@/lib/css";
import { Glint } from "./Glint";

/** Placement of the three hero sparkles in the ornament's 600x360 viewBox, with their pixel sizes. */
const SPARKS = [
  { x: 300, y: 120, size: 18 },
  { x: 150, y: 262, size: 12 },
  { x: 522, y: 64, size: 22 },
] as const;

/** The roof from the logo, blown up as an outline. Decorative. `glints` adds the hero's three sparkles. */
export function RoofOrnament({ className, glints = false }: { className?: string; glints?: boolean }) {
  return (
    <div className={className ? `roof-orn ${className}` : "roof-orn"} aria-hidden="true">
      <svg viewBox="0 0 600 360" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" focusable="false">
        <path d="M20 340 L300 40 L580 340" vectorEffect="non-scaling-stroke" />
        <path d="M430 179 V100 H474 V226" vectorEffect="non-scaling-stroke" />
      </svg>
      {glints
        ? SPARKS.map((s, i) => (
            <Glint
              key={s.x}
              size={s.size}
              className="glint--hero"
              style={{ left: `${(s.x / 600) * 100}%`, top: `${(s.y / 360) * 100}%`, ...vars({ "--i": i }) }}
            />
          ))
        : null}
    </div>
  );
}
