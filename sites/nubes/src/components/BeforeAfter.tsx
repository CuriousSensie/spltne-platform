"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import { ArrowsIcon } from "./Icons";
import type { JobImages } from "@/lib/jobs";

export interface Job {
  name: string;
  note: string;
  beforeAlt: string;
  afterAlt: string;
  images: JobImages;
}

interface Props {
  jobs: Job[];
  sliderLabel: string;
  hint: string;
  beforeLabel: string;
  afterLabel: string;
  jobsLabel: string;
  sourceNote: string;
}

const clamp = (n: number): number => Math.min(96, Math.max(4, n));

/**
 * Signature component: the company's own PREJ / POTEM photos as a reveal slider. Drag (pointer), or use the arrow
 * keys on the handle (role="slider"). Without JavaScript it shows the "after" half beside the "before" half.
 * One gentle demo sweep when it scrolls into view; none with prefers-reduced-motion.
 */
export function BeforeAfter({ jobs, sliderLabel, hint, beforeLabel, afterLabel, jobsLabel, sourceNote }: Props) {
  const uid = useId();
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const demoTimers = useRef<number[]>([]);
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const [demo, setDemo] = useState(false);
  const [touched, setTouched] = useState(false);
  const job = jobs[active] ?? jobs[0];

  const stopDemo = useCallback(() => {
    demoTimers.current.forEach((id) => window.clearTimeout(id));
    demoTimers.current = [];
    setDemo(false);
  }, []);

  useEffect(() => {
    const el = frame.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setDemo(true);
        const steps: [number, number][] = [[700, 24], [1700, 76], [2700, 50]];
        demoTimers.current = steps.map(([ms, p]) => window.setTimeout(() => setPos(p), ms));
        demoTimers.current.push(window.setTimeout(() => setDemo(false), 3400));
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      demoTimers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const moveTo = (clientX: number): void => {
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(clamp(((clientX - r.left) / r.width) * 100));
  };

  const onDown = (e: PointerEvent<HTMLDivElement>): void => {
    stopDemo();
    setTouched(true);
    dragging.current = true;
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
    const step = e.shiftKey ? 15 : 5;
    let next = pos;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = pos - step;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = pos + step;
    else if (e.key === "Home") next = 4;
    else if (e.key === "End") next = 96;
    else return;
    e.preventDefault();
    stopDemo();
    setTouched(true);
    setPos(clamp(next));
  };

  const pick = (i: number): void => {
    stopDemo();
    setActive(i);
    setPos(50);
  };

  if (!job) return null;

  return (
    <figure className="ba">
      <div
        ref={frame}
        className={demo ? "ba__frame is-demo" : "ba__frame"}
        style={{ "--pos": `${pos}%` } as CSSProperties}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {jobs.map((j, i) => (
          <div key={j.name} className={i === active ? "ba__pair is-on" : "ba__pair"} aria-hidden={i === active ? undefined : true}>
            <Image className="ba__img ba__img--before" src={j.images.before} alt={i === active ? j.beforeAlt : ""} sizes="(max-width: 900px) 92vw, 560px" priority={i === 0} draggable={false} />
            <Image className="ba__img ba__img--after" src={j.images.after} alt={i === active ? j.afterAlt : ""} sizes="(max-width: 900px) 92vw, 560px" priority={i === 0} draggable={false} />
          </div>
        ))}
        <span className="ba__tag ba__tag--before" aria-hidden="true">{beforeLabel}</span>
        <span className="ba__tag ba__tag--after" aria-hidden="true">{afterLabel}</span>
        <div
          className="ba__handle"
          role="slider"
          tabIndex={0}
          aria-label={sliderLabel}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${beforeLabel} ${Math.round(100 - pos)} %, ${afterLabel} ${Math.round(pos)} %`}
          onKeyDown={onKey}
        >
          <span className="ba__grip"><ArrowsIcon width={22} height={22} /></span>
        </div>
        {!touched && !demo ? <span className="ba__hint" aria-hidden="true">{hint}</span> : null}
      </div>

      <div className="ba__picker" role="group" aria-label={jobsLabel}>
        {jobs.map((j, i) => (
          <button
            key={j.name}
            id={`${uid}-job-${i}`}
            type="button"
            className="ba__job"
            aria-pressed={i === active}
            onClick={() => pick(i)}
          >
            <Image src={j.images.before} alt="" width={40} height={30} sizes="40px" aria-hidden="true" />
            <span>{j.name}</span>
          </button>
        ))}
      </div>
      <figcaption className="ba__cap">
        <strong>{job.name}</strong>
        <span>{job.note}</span>
        <small>{sourceNote}</small>
      </figcaption>
    </figure>
  );
}
