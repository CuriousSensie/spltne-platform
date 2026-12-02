import type { CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import { Signature } from "@/components/Signature";
import { Stamp } from "@/components/Stamp";
import type { Content } from "@/lib/types";

/**
 * The hero work order. Static markup; the one-time sequence (rows, ticks, signature, stamp) is CSS in
 * globals.css and ends in the default state, so reduced motion shows the finished sheet at first paint.
 */
export function HeroSheet({ sheet }: { sheet: Content["hero"]["sheet"] }) {
  return (
    <div className="hsheet sheet-stack" aria-hidden="true">
      <div className="sheet sheet--perf hsheet__paper">
        <p className="hsheet__title">{sheet.title}</p>
        <ul className="hsheet__rows">
          {sheet.rows.map((row, i) => (
            <li key={row.name} className="hsheet__row" style={{ ["--n" as string]: i } as CSSProperties}>
              <span className="tickbox">
                <span className="tickbox__mark">
                  <Icon name="tick" size={16} />
                </span>
              </span>
              <span className="hsheet__text">{row.name}</span>
            </li>
          ))}
        </ul>
        <div className="hsheet__sign">
          <Signature />
          <span className="hsheet__line" />
          <span className="hsheet__label">{sheet.sign}</span>
        </div>
        <Stamp className="hsheet__stamp">{sheet.stamp}</Stamp>
      </div>
    </div>
  );
}
