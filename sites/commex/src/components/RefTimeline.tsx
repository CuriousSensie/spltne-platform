import type { CSSProperties } from "react";
import type { Content } from "@/lib/types";

interface Row {
  name: string;
  from: number;
  to: number;
}

/** Parses the text years from content; rows with a missing or reversed range are skipped instead of drawn wrong. */
function parseRows(items: Content["reference"]["timeline"]["items"]): Row[] {
  const rows: Row[] = [];
  for (const item of items) {
    const from = Number(item.from);
    const to = Number(item.to);
    if (!Number.isFinite(from) || !Number.isFinite(to) || from > to) continue;
    rows.push({ name: item.name, from, to });
  }
  // latest end first, then earliest start
  return rows.sort((a, b) => b.to - a.to || a.from - b.from || a.name.localeCompare(b.name, "sl"));
}

/** Axis labels: first and last year of the data plus the decades between them, never closer than 4 years. */
function axisYears(min: number, max: number): number[] {
  const years = [min];
  for (let y = Math.ceil((min + 1) / 10) * 10; y < max; y += 10) {
    if (y - (years[years.length - 1] ?? min) >= 4 && max - y >= 4) years.push(y);
  }
  years.push(max);
  return years;
}

/** Horizontal bars per long-running client on an axis computed from the data. */
export function RefTimeline({ timeline }: { timeline: Content["reference"]["timeline"] }) {
  const rows = parseRows(timeline.items);
  if (!rows.length) return null;
  const min = Math.min(...rows.map((r) => r.from));
  const max = Math.max(...rows.map((r) => r.to));
  const span = Math.max(1, max - min);
  const pct = (year: number) => ((year - min) / span) * 100;
  const years = axisYears(min, max);

  return (
    <div className="timeline">
      <header className="timeline__head">
        <h3 className="h3">{timeline.title}</h3>
        <p>{timeline.lead}</p>
      </header>
      <div className="tl" role="group" aria-label={timeline.caption}>
        <div className="tl__axis" aria-hidden="true">
          <span className="tl__axis-name" />
          <span className="tl__axis-track">
            {years.map((y, i) => (
              <span
                key={y}
                className="tl__year"
                data-edge={i === 0 ? "start" : i === years.length - 1 ? "end" : undefined}
                style={{ left: `${pct(y)}%` }}
              >
                {y}
              </span>
            ))}
          </span>
        </div>
        <ol className="tl__rows" role="list">
          {rows.map((r, i) => {
            const ongoing = r.to === max;
            return (
              <li
                key={`${r.name}-${r.from}-${r.to}`}
                className={`tl__row draw${ongoing ? " is-ongoing" : ""}`}
                style={{ "--i": i } as CSSProperties}
              >
                <span className="visually-hidden">
                  {r.name}, {timeline.fromLabel} {r.from} {timeline.toLabel} {r.to}
                </span>
                <span className="tl__name" aria-hidden="true">
                  {r.name}
                </span>
                <span className="tl__track" aria-hidden="true">
                  <span className="tl__bar" style={{ left: `${pct(r.from)}%`, width: `${((r.to - r.from) / span) * 100}%` }} />
                </span>
              </li>
            );
          })}
        </ol>
        <div className="tl__grid" aria-hidden="true">
          {years.map((y) => (
            <span key={y} style={{ left: `${pct(y)}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
