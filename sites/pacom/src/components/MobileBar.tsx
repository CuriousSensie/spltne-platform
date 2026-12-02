"use client";

import { useEffect, useState } from "react";
import { Btn } from "@/components/Btn";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  nav: Content["nav"];
  phoneTel: string;
}

/**
 * Two equal buttons pinned to the bottom edge on phones. Hidden while the inquiry section, the footer
 * or the platform "next steps" block is on screen, so it never covers them.
 */
export function MobileBar({ nav, phoneTel }: Props) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const targets = [
      document.getElementById(ANCHORS.inquiry),
      document.querySelector("footer"),
      document.getElementById(ANCHORS.nextSteps),
    ].filter((n): n is HTMLElement => n !== null);
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setHidden(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mbar" data-hidden={hidden} aria-label={nav.bar} role="group">
      <Btn href={`tel:${phoneTel}`} variant="secondary" icon="phone">
        {nav.barCall}
      </Btn>
      <Btn href={`#${ANCHORS.inquiry}`}>{nav.cta}</Btn>
    </div>
  );
}
