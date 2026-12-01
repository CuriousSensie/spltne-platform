"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Navy Doseg section wrapper. An IntersectionObserver on the six `[data-step]` items writes `data-active`
 * and `--h` onto the section; CSS does the rest. No scroll listeners, no scroll-jacking.
 * No JS: data-active stays 0, the marker rests at 0 and every step is visible.
 */
export function DosegSection({ children, labelledBy }: { children: ReactNode; labelledBy: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          const index = steps.indexOf(el);
          if (index < 0) continue;
          root.dataset.active = String(index);
          root.style.setProperty("--h", el.dataset.h ?? "0");
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="doseg" className="s s--navy doseg" data-active="0" aria-labelledby={labelledBy} style={{ "--h": 0 } as CSSProperties}>
      {children}
    </section>
  );
}
