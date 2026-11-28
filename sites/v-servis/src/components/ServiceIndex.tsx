"use client";

import { useState } from "react";
import { Photo } from "./Photo";
import { SERVICES } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  items: Content["services"]["items"];
  /** indices into SERVICES to show, in order */
  show: readonly number[];
}

/** Editorial index: number, name, one-liner; a photo follows the hovered row. Plain rows: the service pages were removed. */
export function ServiceIndex({ items, show }: Props) {
  const [active, setActive] = useState<number>(show[0] ?? 0);
  const activeItem = items[active];

  return (
    <div className="sindex__layout">
      <ol className="sindex__list">
        {show.map((idx, n) => {
          const meta = SERVICES[idx];
          const item = items[idx];
          if (!meta || !item) return null;
          return (
            <li key={meta.slug} data-reveal style={{ "--d": `${Math.min(n, 5) * 60}ms` } as React.CSSProperties}>
              <div className="srow" onMouseEnter={() => setActive(idx)}>
                <span className="srow__num" aria-hidden="true">
                  {String(n + 1).padStart(2, "0")}
                </span>
                <span className="srow__name">{item.name}</span>
                <span className="srow__short">{item.short}</span>
              </div>
            </li>
          );
        })}
      </ol>
      <aside className="sindex__preview" aria-hidden="true">
        <div className="stack">
          {show.map((idx) => {
            const meta = SERVICES[idx];
            if (!meta) return null;
            return <Photo key={meta.slug} k={meta.photo} alt="" sizes="40vw" className={active === idx ? "is-on" : undefined} />;
          })}
        </div>
        <p className="sindex__cap">{activeItem?.short}</p>
      </aside>
    </div>
  );
}
