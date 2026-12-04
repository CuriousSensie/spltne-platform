"use client";

import { useEffect } from "react";

/** Same-origin path the site's proxy answers (`BEACON_PATH` in `@spletne/guard`). */
const BEACON_PATH = "/__spl/t";
const IDLE_MS = 60_000;
const FLUSH_EVERY_MS = 60_000;

/**
 * Tells us (in the admin) how the client used their preview: seconds spent actively reading, how far they scrolled and
 * whether they tapped a phone number, an email address or an element marked `data-track`. Numbers only. It keeps its
 * counters in memory (no cookie, no localStorage) and sends them when the tab is hidden, closed, or once a minute.
 * Renders nothing. Part of the shared next-steps block, so every preview has it.
 */
export function Beacon() {
  useEffect(() => {
    let activeSec = 0;
    let maxScroll = 0;
    const taps = { phone: 0, email: 0, cta: 0 };
    let sentScroll = -1;
    let lastInput = Date.now();

    const touch = () => { lastInput = Date.now(); };
    const measureScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight;
      if (total <= 0) return;
      maxScroll = Math.max(maxScroll, Math.min(100, Math.round(((window.scrollY + window.innerHeight) / total) * 100)));
    };
    const tick = () => {
      if (document.visibilityState === "visible" && Date.now() - lastInput < IDLE_MS) activeSec += 1;
    };
    const onClick = (e: MouseEvent) => {
      touch();
      const el = e.target instanceof Element ? e.target : null;
      const a = el?.closest("a[href]");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) taps.phone += 1;
      else if (href.startsWith("mailto:")) taps.email += 1;
      else if (el?.closest("[data-track]")) taps.cta += 1;
    };

    const flush = () => {
      measureScroll();
      if (!activeSec && !taps.phone && !taps.email && !taps.cta && maxScroll === sentScroll) return;
      const body = JSON.stringify({ activeSec, maxScroll, taps });
      sentScroll = maxScroll;
      activeSec = 0;
      taps.phone = taps.email = taps.cta = 0;
      try {
        if (!navigator.sendBeacon?.(BEACON_PATH, new Blob([body], { type: "application/json" }))) {
          void fetch(BEACON_PATH, { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
        }
      } catch {
        // Measuring must never get in the client's way.
      }
    };
    const onHide = () => { if (document.visibilityState === "hidden") flush(); };

    const timer = window.setInterval(tick, 1000);
    const flusher = window.setInterval(flush, FLUSH_EVERY_MS);
    const onScroll = () => { touch(); measureScroll(); };
    const opts = { passive: true } as const;
    window.addEventListener("scroll", onScroll, opts);
    window.addEventListener("pointerdown", touch, opts);
    window.addEventListener("keydown", touch, opts);
    document.addEventListener("click", onClick, true);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flush);
    measureScroll();

    return () => {
      window.clearInterval(timer);
      window.clearInterval(flusher);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", flush);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", touch);
      window.removeEventListener("keydown", touch);
      flush();
    };
  }, []);

  return null;
}
