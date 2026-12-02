"use client";

import { useEffect, useRef } from "react";
import { Glint } from "@/components/Glint";
import type { Content } from "@/lib/types";

/** Node positions along the roof in the 1200x220 viewBox, and the draw progress at which each lights up. */
const NODES = [
  { x: 20, y: 200, at: 0 },
  { x: 407, y: 83, at: 0.33 },
  { x: 793, y: 83, at: 0.66 },
  { x: 1180, y: 200, at: 1 },
] as const;
const ROOF = "M20 200 L600 24 L1180 200";
const EPS = 0.001;

const pad = (n: number) => String(n).padStart(2, "0");

/** The method as a roofline that draws with scroll (desktop) or a vertical rail (phones). Final state when motion is reduced. */
export function RoofLine({ steps, ariaLabel }: { steps: Content["process"]["steps"]; ariaLabel: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepEls = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));
    const nodeEls = Array.from(root.querySelectorAll<SVGGElement>("[data-node]"));

    const apply = (draw: number) => {
      root.style.setProperty("--draw", draw.toFixed(4));
      NODES.forEach((n, i) => {
        const reached = draw + EPS >= n.at;
        stepEls[i]?.setAttribute("data-reached", String(reached));
        nodeEls[i]?.setAttribute("data-reached", String(reached));
      });
    };

    if (reduced) {
      apply(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top crosses 80% of the viewport, 1 when its bottom crosses 40%,
      // so the last step is already lit while it is being read.
      const draw = (vh * 0.8 - r.top) / (vh * 0.4 + r.height);
      apply(Math.min(1, Math.max(0, draw)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="roofline" ref={rootRef}>
      <div className="roofline__roofwrap">
        <svg className="roofline__roof" viewBox="0 0 1200 220" fill="none" aria-hidden="true" focusable="false">
          <path className="roofline__rail" d={ROOF} pathLength={1} />
          <path className="roofline__draw" d={ROOF} pathLength={1} />
          <path className="roofline__tick" d="M20 208 V220 M407 91 V220 M793 91 V220 M1180 208 V220" />
          {NODES.map((n) => (
            <g key={n.x} className="roofline__node" data-node data-reached="false" transform={`translate(${n.x} ${n.y})`}>
              <circle className="roofline__ring" r="6" />
              <circle className="roofline__core" r="3.6" />
            </g>
          ))}
        </svg>
        <span className="roofline__ridge" aria-hidden="true">
          <Glint size={22} />
        </span>
      </div>
      <ol className="roofline__steps" aria-label={ariaLabel}>
        {steps.map((s, i) => (
          <li key={s.title} className="roofline__step" data-step data-reached="false">
            <span className="roofline__dot" aria-hidden="true" />
            <span className="roofline__num" aria-hidden="true">
              {pad(i + 1)}
            </span>
            <h3 className="roofline__title">{s.title}</h3>
            <p className="roofline__text">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
