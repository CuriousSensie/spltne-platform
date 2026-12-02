"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Btn } from "@/components/Btn";
import { Icon } from "@/components/Icon";
import { LOGO } from "@/lib/images";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  nav: Content["nav"];
  phoneDisplay: string;
  phoneTel: string;
  logoAlt: string;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Full-height sheet under 1024px. Focus is trapped while open, Esc closes, the opener carries aria-expanded. */
export function MobileMenu({ nav, phoneDisplay, phoneTel, logoAlt }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("menu-open");
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.documentElement.classList.remove("menu-open");
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        className="hdr__menu"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={nav.menuOpen}
        onClick={() => setOpen(true)}
      >
        <Icon name="menu" size={22} />
        <span>{nav.menu}</span>
      </button>
      {open ? (
        <div id={panelId} ref={panelRef} className="mmenu" role="dialog" aria-modal="true" aria-label={nav.mobile}>
          <div className="mmenu__top wrap">
            <a className="hdr__logo" href={`#${ANCHORS.top}`} aria-label={nav.home} onClick={() => setOpen(false)}>
              <Image src={LOGO} alt={logoAlt} width={300} height={259} sizes="60px" />
            </a>
            <button ref={closeRef} type="button" className="hdr__menu" aria-label={nav.menuClose} onClick={close}>
              <Icon name="close" size={22} />
              <span>{nav.menu}</span>
            </button>
          </div>
          <nav className="mmenu__nav wrap" aria-label={nav.mobile}>
            <ul>
              {nav.items.map((item) => (
                <li key={item.anchor + item.label}>
                  <a href={`#${item.anchor}`} onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="mmenu__tel" href={`tel:${phoneTel}`} aria-label={nav.call}>
              <Icon name="phone" size={22} />
              <span>{phoneDisplay}</span>
            </a>
            <Btn href={`#${ANCHORS.inquiry}`} className="mmenu__cta">
              {nav.cta}
            </Btn>
          </nav>
        </div>
      ) : null}
    </>
  );
}
