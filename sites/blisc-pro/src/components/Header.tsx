"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { LogoMark } from "@/components/LogoMark";
import { ANCHORS, anchor } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  nav: Content["nav"];
  contact: Content["contact"];
  brand: Content["brand"];
}

export function Header({ nav, contact, brand }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const links = [
    { id: ANCHORS.services, label: nav.services },
    { id: ANCHORS.company, label: nav.company },
    { id: ANCHORS.process, label: nav.process },
    { id: ANCHORS.faq, label: nav.faq },
    { id: ANCHORS.contact, label: nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const f = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = f[0];
      const last = f[f.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Closing the menu when the viewport grows past the mobile layout avoids a locked page behind the desktop header.
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => {
      if (mq.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled} data-surface={scrolled ? "paper" : "navy"}>
        <div className="site-header__in">
          <a className="site-header__logo" href={anchor(ANCHORS.top)} aria-label={nav.home}>
            <LogoMark brand={brand} />
          </a>
          <nav className="site-header__nav" aria-label={nav.main}>
            <ul>
              {links.map((l) => (
                <li key={l.id}>
                  <a href={anchor(l.id)}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-header__actions">
            <Button href={anchor(ANCHORS.inquiry)} variant={scrolled ? "ghost" : "onNavy"} className="site-header__inquiry">
              {nav.inquiry}
            </Button>
            <Button href={`tel:${contact.phoneTel}`} variant="solid" className="site-header__phone">
              {contact.phoneDisplay}
            </Button>
            <button
              ref={openerRef}
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={nav.menuOpen}
              onClick={() => setOpen(true)}
            >
              <span className="menu-btn__label">{nav.menu}</span>
              <span className="menu-btn__bars" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={panelRef}
        className="menu-panel"
        data-surface="navy-950"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label={nav.menuPanel}
        hidden={!open}
      >
        <div className="menu-panel__bar">
          <a className="site-header__logo" href={anchor(ANCHORS.top)} aria-label={nav.home} onClick={() => setOpen(false)}>
            <LogoMark brand={brand} />
          </a>
          <button ref={closeRef} type="button" className="menu-btn" aria-label={nav.menuClose} onClick={close}>
            <span className="menu-btn__label">{nav.menuClose}</span>
            <span className="menu-btn__x" aria-hidden="true" />
          </button>
        </div>
        <nav className="menu-panel__nav" aria-label={nav.main}>
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <a href={anchor(l.id)} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={anchor(ANCHORS.inquiry)} onClick={() => setOpen(false)}>
                {nav.inquiry}
              </a>
            </li>
          </ul>
        </nav>
        <a className="menu-panel__phone" href={`tel:${contact.phoneTel}`}>
          {contact.phoneDisplay}
        </a>
      </div>
    </>
  );
}
