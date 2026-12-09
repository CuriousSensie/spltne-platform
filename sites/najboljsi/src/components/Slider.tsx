"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

interface Props {
  before: StaticImageData;
  after: StaticImageData;
  altBefore: string;
  altAfter: string;
  label: string;
  beforeLabel: string;
  afterLabel: string;
}

const STEP = 5;
const clamp = (n: number): number => Math.min(100, Math.max(0, n));

/**
 * Before/after slider with the company's own, untouched photos. Drag, or focus the handle and use the arrow keys.
 * On first view it sweeps once to show it can be moved (skipped with reduced motion).
 */
export function Slider({ before, after, altBefore, altAfter, label, beforeLabel, afterLabel }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [easing, setEasing] = useState(false);
  const dragging = useRef(false);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setEasing(true);
        timers.push(window.setTimeout(() => setPos(28), 250));
        timers.push(window.setTimeout(() => setPos(66), 1100));
        timers.push(window.setTimeout(() => setPos(50), 1900));
        timers.push(window.setTimeout(() => setEasing(false), 2500));
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const moveTo = (clientX: number): void => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.width > 0) setPos(clamp(((clientX - r.left) / r.width) * 100));
  };
  const onDown = (e: PointerEvent<HTMLDivElement>): void => {
    dragging.current = true;
    setEasing(false);
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>): void => {
    if (dragging.current) moveTo(e.clientX);
  };
  const onUp = (): void => {
    dragging.current = false;
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") setPos((p) => clamp(p - STEP));
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") setPos((p) => clamp(p + STEP));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
    setEasing(false);
  };

  return (
    <div
      ref={box}
      className={easing ? "ba is-easing" : "ba"}
      style={{ ["--ratio" as string]: `${after.width} / ${after.height}`, ["--ratio-n" as string]: after.width / after.height }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <Image className="ba__img" src={after} alt={altAfter} fill sizes="(max-width: 900px) 92vw, 560px" draggable={false} />
      <div className="ba__top" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image className="ba__img" src={before} alt={altBefore} fill sizes="(max-width: 900px) 92vw, 560px" draggable={false} />
      </div>
      <span className="ba__tag ba__tag--before">{beforeLabel}</span>
      <span className="ba__tag ba__tag--after">{afterLabel}</span>
      <div
        className="ba__handle"
        style={{ left: `${pos}%` }}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKey}
      >
        <span className="ba__knob" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </div>
  );
}
