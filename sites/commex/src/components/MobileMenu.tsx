"use client";

import { useEffect, useRef } from "react";
import { Logo } from "@/components/Logo";
import { CONTACT_HREF, anchor, NAV_SECTIONS, type NavSection } from "@/data/site";
import type { Content } from "@/lib/types";

interface Props {
  open: boolean;
  onClose: () => void;
  active: NavSection | null;
  nav: Content["nav"];
  contact: Content["contact"];
  brand: Content["brand"];
}

/** Full-screen overlay: focus trap, Esc closes, body scroll locked while open. */
export function MobileMenu({ open, onClose, active, nav, contact, brand }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !ref.current) return;
      const focusable = ref.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div ref={ref} id="mobile-menu" className="menu" data-open={open} role="dialog" aria-modal="true" aria-label={nav.mobileNav} inert={!open}>
      <div className="menu__top">
        <Logo brand={brand} />
        <button ref={closeRef} type="button" className="menu-btn" onClick={onClose}>
          <span>{nav.closeMenu}</span>
        </button>
      </div>
      <nav className="menu__nav" aria-label={nav.mobileNav}>
        {NAV_SECTIONS.map((id, i) => (
          <a key={id} href={anchor(id)} onClick={onClose} aria-current={active === id ? "location" : undefined}>
            <span className="menu__n">{String(i + 1).padStart(2, "0")}</span>
            {nav[id]}
          </a>
        ))}
      </nav>
      <div className="menu__foot">
        <a className="menu__phone" href={`tel:${contact.phoneTel}`}>
          {contact.phoneDisplay}
        </a>
        <a href={`tel:${contact.mobileTel}`}>{contact.mobileDisplay}</a>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a className="btn btn--hivis" href={CONTACT_HREF} onClick={onClose}>
          <span>{nav.cta}</span>
        </a>
      </div>
    </div>
  );
}
