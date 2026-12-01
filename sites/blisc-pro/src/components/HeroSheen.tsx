"use client";

import { useEffect, useRef } from "react";

const REST = 200; // resting position of the band (soft highlight across the middle letters)
const FROM = -120; // band fully off the left edge
const TO = 520; // band fully off the right edge
const SWEEP_MS = 1600;
const LERP = 0.12;

const ease = (t: number) => 1 - Math.pow(1 - t, 4); // approximates cubic-bezier(0.2, 0.7, 0.1, 1)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * The signature: a light band sweeping across the engraved wordmark.
 * Decorative only (aria-hidden). Only the band's transform changes per frame (through `--p`).
 */
export function HeroSheen({ wordmark }: { wordmark: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const hero = root?.closest<HTMLElement>("[data-hero]");
    if (!root || !hero) return;

    root.dataset.live = "true";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      root.style.setProperty("--p", String(REST));
      return;
    }

    let current = FROM;
    let target = REST;
    let drift = 0;
    let sweepStart = 0;
    let sweeping = false;
    let running = false;
    let raf = 0;

    const paint = () => root.style.setProperty("--p", (current + drift).toFixed(2));

    const band = root.querySelector<HTMLElement>(".sheen__band");

    const frame = (now: number) => {
      running = false;
      if (sweeping) {
        const t = clamp((now - sweepStart) / SWEEP_MS, 0, 1);
        current = FROM + (TO - FROM) * ease(t);
        if (t >= 1) {
          // The band has left the word on the right: bring it back to rest with a fade, so it never swishes backwards.
          sweeping = false;
          current = REST;
          target = REST;
          if (band) {
            band.style.transition = "none";
            band.style.opacity = "0";
            paint();
            void band.offsetWidth; // flush so the fade-in below starts from 0
            band.style.transition = "opacity 700ms var(--ease)";
            band.style.opacity = "1";
          }
        }
        paint();
        schedule();
        return;
      }
      current += (target - current) * LERP;
      if (Math.abs(target - current) < 0.05) current = target;
      paint();
      if (current !== target) schedule();
    };

    function schedule() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }

    const sweep = () => {
      sweeping = true;
      sweepStart = performance.now();
      current = FROM;
      schedule();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const r = hero.getBoundingClientRect();
      const ratio = clamp((e.clientX - r.left) / r.width, 0, 1);
      target = FROM + (TO - FROM) * ratio;
      if (!sweeping) schedule();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      target = REST;
      if (!sweeping) schedule();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || e.pointerType === "pen") return;
      if (!sweeping) sweep();
    };
    const onScroll = () => {
      const h = hero.offsetHeight || 1;
      drift = clamp(window.scrollY / h, 0, 1) * 90;
      if (!sweeping) schedule();
    };

    // will-change only while the hero is on screen
    const io = new IntersectionObserver(([entry]) => {
      if (entry) root.dataset.inview = entry.isIntersecting ? "true" : "false";
    });
    io.observe(hero);

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    hero.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });

    root.style.setProperty("--p", String(FROM));
    sweep();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      hero.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="sheen" data-sheen ref={rootRef} aria-hidden="true">
      <span className="sheen__base">{wordmark}</span>
      <span className="sheen__band">
        <span className="sheen__lit">{wordmark}</span>
      </span>
    </div>
  );
}
