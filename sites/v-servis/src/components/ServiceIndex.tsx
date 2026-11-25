"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "./Photo";
import { SERVICES, serviceHref } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  items: Content["services"]["items"];
  /** indices into SERVICES to show, in order */
  show: readonly number[];
  openLabel: string;
}

/** Editorial index: number, name, one-liner, arrow; a photo follows the hovered or focused row. */
export function ServiceIndex({ items, show, openLabel }: Props) {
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
              <Link
                href={serviceHref(meta.slug)}
                className="srow"
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                aria-label={`${item.name}. ${openLabel}`}
              >
                <span className="srow__num" aria-hidden="true">
                  {String(n + 1).padStart(2, "0")}
                </span>
                <span className="srow__name">{item.name}</span>
                <span className="srow__arrow" aria-hidden="true">
                  →
                </span>
                <span className="srow__short">{item.short}</span>
              </Link>
            </li>
          );
        })}
      </ol>
      <aside className="sindex__preview" aria-hidden="true">
        <div className="stack">
          {show.map((idx) => {
            const meta = SERVICES[idx];
            const item = items[idx];
            if (!meta || !item) return null;
            return (
              <Photo
                key={meta.slug}
                k={meta.photo}
                alt=""
                sizes="40vw"
                className={active === idx ? "is-on" : undefined}
              />
            );
          })}
        </div>
        <p className="sindex__cap">{activeItem?.short}</p>
      </aside>
    </div>
  );
}
