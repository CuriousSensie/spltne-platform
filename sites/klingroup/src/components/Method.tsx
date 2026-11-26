"use client";

import { useEffect, useRef, useState } from "react";
import { Illustration, type IlloKind } from "@/components/Illustration";
import type { Content } from "@/lib/types";

/**
 * Working method with a line that draws as the section scrolls through the viewport.
 * The line is a transform (scaleX/scaleY) on a child element; reduced motion shows it fully drawn.
 */
export function Method({ steps, illos }: { steps: Content["method"]["steps"]; illos: readonly IlloKind[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top enters the lower third, 1 when its bottom reaches the upper two thirds.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const total = r.height + (start - end);
      const done = start - r.top;
      setP(Math.min(1, Math.max(0, done / total)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    setP(0);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol className="method" ref={ref} style={{ ["--p" as string]: p }}>
      <span className="method__line" aria-hidden="true">
        <i />
      </span>
      {steps.map((s, i) => (
        <li key={s.name} className="method__step" data-on={p >= (i + 0.35) / steps.length}>
          {illos[i] ? <Illustration kind={illos[i]} className="method__illo" /> : null}
          <span className="method__k">{s.k}</span>
          <h3 className="display t-h3">{s.name}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
