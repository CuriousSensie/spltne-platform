"use client";

import { useEffect, useRef } from "react";

/**
 * A 1px sentinel at the very top of the page. When it scrolls out of view the header gets
 * `is-scrolled` (hairline and shadow). An IntersectionObserver, not a scroll listener.
 */
export function ScrollHairline() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = ref.current;
    const header = document.querySelector<HTMLElement>("[data-hdr]");
    if (!sentinel || !header || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      header.classList.toggle("is-scrolled", !entry.isIntersecting);
    });
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  return <div ref={ref} className="sentinel" aria-hidden="true" />;
}
