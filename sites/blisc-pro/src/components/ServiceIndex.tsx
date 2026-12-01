"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Glint } from "@/components/Glint";
import { stagger } from "@/lib/css";
import type { Content } from "@/lib/types";

interface Props {
  items: Content["services"]["items"];
  /** One server-rendered panel per item (art or photo), in the same order. */
  panels: ReactNode[];
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Numbered service rows. The row nearest the viewport centre "wakes" and the sticky panel (desktop) swaps to its art. */
export function ServiceIndex({ items, panels }: Props) {
  const [active, setActive] = useState(0);
  const rowsRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const rows = rowsRef.current.filter((r): r is HTMLLIElement => r !== null);
    if (typeof IntersectionObserver === "undefined" || rows.length === 0) return;
    // A thin band across the middle of the viewport: the row crossing it is the active one.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = rows.indexOf(e.target as HTMLLIElement);
          if (i >= 0) setActive(i);
        }
      },
      { rootMargin: "-49% 0px -49% 0px", threshold: 0 },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="svc">
      <ol className="svc__list">
        {items.map((s, i) => (
          <li
            key={s.name}
            ref={(el) => {
              rowsRef.current[i] = el;
            }}
            className="svc__row"
            data-active={active === i}
            data-reveal
            style={stagger(0)}
          >
            <span className="svc__num" aria-hidden="true">
              {pad(i + 1)}
            </span>
            <div className="svc__body">
              <h3 className="svc__name">{s.name}</h3>
              <p className="svc__text">{s.body}</p>
              {s.tags.length > 0 ? (
                <ul className="svc__tags">
                  {s.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              ) : null}
            </div>
            <span className="svc__trail" aria-hidden="true">
              <span className="svc__trail-in">
                <Glint size={11} />
              </span>
            </span>
          </li>
        ))}
      </ol>
      <div className="svc__aside" aria-hidden="true">
        <div className="svc__panel">
          {panels.map((p, i) => (
            <div key={items[i]?.name ?? i} className="svc__art" data-on={active === i}>
              {p}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
