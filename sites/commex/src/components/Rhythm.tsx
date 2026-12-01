import type { CSSProperties } from "react";
import type { Content } from "@/lib/types";

const WEEK_DAYS = [1, 2, 3, 4, 5] as const;
/** How many of the five cells are filled per rhythm row: daily 5, weekly 1, periodic 0 (dashed, "by agreement"). */
const FILLED = [5, 1, 0] as const;

/** Three rows: name, a decorative week strip, and the client's own task list. */
export function Rhythm({ prostori }: { prostori: Content["prostori"] }) {
  return (
    <ul className="rhythm" role="list">
      {prostori.rhythm.map((row, i) => {
        const filled = FILLED[i] ?? 0;
        return (
          <li key={row.name} className="rhythm__row rv" style={{ "--d": `${i * 80}ms` } as CSSProperties}>
            <div className="rhythm__head">
              <h3 className="h3 rhythm__name">{row.name}</h3>
              <p className="rhythm__tag">{row.tag}</p>
              <div className="week" role="img" aria-label={prostori.weekAria} data-filled={filled}>
                {WEEK_DAYS.map((d) => (
                  <span key={d} className={`week__cell${d <= filled ? " is-on" : ""}`} aria-hidden="true" />
                ))}
              </div>
            </div>
            <ul className="rhythm__tasks" role="list">
              {row.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
