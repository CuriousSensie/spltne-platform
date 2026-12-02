import type { Content } from "@/lib/types";
import { rv } from "@/lib/reveal";

/** "Brez pavšala": a small paper sheet with two pseudo-sheets behind it. */
export function PayCallout({ pay, className }: { pay: Content["method"]["pay"]; className?: string }) {
  return (
    <div className={`pay sheet-stack${className ? ` ${className}` : ""}`} {...rv(1)}>
      <div className="sheet pay__paper">
        <p className="pay__title">{pay.title}</p>
        <p className="pay__body">{pay.body}</p>
      </div>
    </div>
  );
}
