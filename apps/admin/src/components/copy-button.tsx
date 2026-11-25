"use client";

import { useEffect, useRef, useState } from "react";
import { IconCheck, IconCopy } from "./icons";

/** Copies `value`, confirms with a check mark and announces the result; reports failure when the clipboard is blocked. */
export function CopyButton({ value, label, text }: { value: string; label: string; text?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("done");
    } catch (error) {
      console.error("Clipboard write failed", error);
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  };

  return (
    <>
      <button type="button" className={text ? "secondary sm" : "ghost icon"} onClick={copy} aria-label={label} title={label}>
        {state === "done" ? <IconCheck /> : <IconCopy />}
        {text ? (state === "done" ? "Copied" : state === "failed" ? "Copy failed" : text) : null}
      </button>
      <span className="sr" role="status">{state === "done" ? "Copied" : state === "failed" ? "Copy failed" : ""}</span>
    </>
  );
}
