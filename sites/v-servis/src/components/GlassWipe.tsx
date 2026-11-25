"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Photo } from "./Photo";
import type { Content } from "@/lib/types";
import { FOCUS } from "@/lib/images";

const GRID_X = 18;
const GRID_Y = 22;
const CLEAR_THRESHOLD = 0.5;

function parseFocus(f: string): [number, number] {
  const [x = "50%", y = "50%"] = f.split(" ");
  return [parseFloat(x) / 100, parseFloat(y) / 100];
}

/** Draw `img` into a w×h box with object-fit: cover at the given focal point. */
function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number, fx: number, fy: number) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return;
  const scale = Math.max(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.drawImage(img, (w - dw) * fx, (h - dh) * fy, dw, dh);
}

function makeCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = Math.max(4, Math.round(w));
  c.height = Math.max(4, Math.round(h));
  return c;
}

/** Frosted glass: a heavily down-scaled, tinted, grainy copy of the photo. */
function paintFrost(canvas: HTMLCanvasElement, img: HTMLImageElement, focus: [number, number]) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const tiny = makeCanvas(w / 20, h / 20);
  const tctx = tiny.getContext("2d");
  const mid = makeCanvas(w / 9, h / 9);
  const mctx = mid.getContext("2d");
  if (!tctx || !mctx) return;
  tctx.imageSmoothingQuality = "high";
  mctx.imageSmoothingQuality = "high";
  drawCover(tctx, img, tiny.width, tiny.height, focus[0], focus[1]);
  mctx.drawImage(tiny, 0, 0, mid.width, mid.height);
  ctx.drawImage(mid, 0, 0, w, h);

  ctx.fillStyle = "rgba(245, 242, 235, 0.5)";
  ctx.fillRect(0, 0, w, h);

  // fine grain, like condensation
  const grain = makeCanvas(160, 160);
  const gctx = grain.getContext("2d");
  if (gctx) {
    const data = gctx.createImageData(grain.width, grain.height);
    for (let i = 0; i < data.data.length; i += 4) {
      const v = 200 + Math.random() * 55;
      data.data[i] = v;
      data.data[i + 1] = v;
      data.data[i + 2] = v;
      data.data[i + 3] = Math.random() * 46;
    }
    gctx.putImageData(data, 0, 0);
    const pattern = ctx.createPattern(grain, "repeat");
    if (pattern) {
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, w, h);
    }
  }
}

interface Props {
  photo: Content["hero"]["photo"];
  labels: Pick<Content["hero"], "wipeButton" | "wipeHint" | "wipeDone">;
}

export function GlassWipe({ photo, labels }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const cells = useRef<Set<number>>(new Set());
  const done = useRef(false);
  const raf = useRef(0);
  const [clear, setClear] = useState(false);
  const [running, setRunning] = useState(false);
  const focus = parseFocus(FOCUS.glassOffice);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    setClear(true);
  }, []);

  // paint the frost once the photo is decoded; repaint on resize until it is wiped
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done.current = true;
      setClear(true);
      return;
    }
    const img = wrap.querySelector("img");
    if (!img) return;
    const paint = () => {
      if (!done.current && img.complete && img.naturalWidth) {
        paintFrost(canvas, img, focus);
        cells.current.clear();
        last.current = null;
      }
    };
    paint();
    img.addEventListener("load", paint);
    const ro = new ResizeObserver(paint);
    ro.observe(canvas);
    return () => {
      img.removeEventListener("load", paint);
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
    // focus is derived from a constant
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stroke = useCallback(
    (x: number, y: number) => {
      const canvas = canvasRef.current;
      if (!canvas || done.current) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = canvas.width / w;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(60, w * 0.16);
      ctx.shadowColor = "#000";
      ctx.shadowBlur = 26;
      ctx.beginPath();
      const from = last.current ?? { x, y };
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.shadowBlur = 0;
      last.current = { x, y };
      const gx = Math.min(GRID_X - 1, Math.max(0, Math.floor((x / w) * GRID_X)));
      const gy = Math.min(GRID_Y - 1, Math.max(0, Math.floor((y / h) * GRID_Y)));
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const cx = gx + dx;
          const cy = gy + dy;
          if (cx >= 0 && cy >= 0 && cx < GRID_X && cy < GRID_Y) cells.current.add(cy * GRID_X + cx);
        }
      }
      if (cells.current.size / (GRID_X * GRID_Y) >= CLEAR_THRESHOLD) finish();
    },
    [finish],
  );

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    stroke(e.clientX - r.left, e.clientY - r.top);
  };

  const autoWipe = () => {
    const canvas = canvasRef.current;
    if (!canvas || done.current || running) return;
    setRunning(true);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const rows = 6;
    const dur = 1700;
    const start = performance.now();
    last.current = null;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 2);
      const p = eased * rows;
      const row = Math.min(rows - 1, Math.floor(p));
      const along = p - row;
      const x = (row % 2 === 0 ? along : 1 - along) * w;
      const y = ((row + 0.5) / rows) * h;
      stroke(x, y);
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else {
        finish();
        setRunning(false);
      }
    };
    raf.current = requestAnimationFrame(tick);
  };

  return (
    <div className={`wipe${clear ? " is-clear" : ""}`} ref={wrapRef}>
      <Photo k="glassOffice" alt={photo.alt} sizes="(min-width: 960px) 42vw, 100vw" priority />
      <div className="wipe__glare" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className={clear ? "is-done" : undefined}
        aria-hidden="true"
        onPointerMove={onMove}
        onPointerDown={onMove}
      />
      <div className="wipe__bar">
        <span className="wipe__hint" aria-hidden="true">
          {labels.wipeHint}
        </span>
        <button type="button" className="wipe__btn" onClick={autoWipe} disabled={running}>
          {labels.wipeButton}
        </button>
      </div>
      <p className="sr-only" role="status">
        {clear ? labels.wipeDone : ""}
      </p>
    </div>
  );
}
