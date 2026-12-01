"use client";

import { useCallback, useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { MobileMenu } from "@/components/MobileMenu";
import { CONTACT_HREF, anchor, NAV_SECTIONS, type NavSection } from "@/data/site";
import type { Content } from "@/lib/types";

interface Props {
  nav: Content["nav"];
  contact: Content["contact"];
  brand: Content["brand"];
}

export function Header({ nav, contact, brand }: Props) {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<NavSection | null>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: the section crossing a line 40% down the viewport is current.
  useEffect(() => {
    const els = NAV_SECTIONS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (!els.length || !("IntersectionObserver" in window)) return;
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        const current = NAV_SECTIONS.find((id) => visible.has(id)) ?? null;
        setActive(current);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    document.getElementById("menu-opener")?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <aside className="util" aria-label={nav.utilBar}>
        <div className="container util__in">
          <span className="util__addr">
            {contact.street}, {contact.city}
          </span>
          <ul className="util__list">
            <li>
              <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
            </li>
            <li>
              <a href={`tel:${contact.mobileTel}`}>{contact.mobileDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
          </ul>
        </div>
      </aside>
      <header className="site-header" data-compact={compact}>
        <div className="container site-header__in">
          <Logo brand={brand} size={56} priority />
          <nav className="nav" aria-label={nav.mainNav}>
            {NAV_SECTIONS.map((id) => (
              <a key={id} href={anchor(id)} aria-current={active === id ? "location" : undefined}>
                {nav[id]}
              </a>
            ))}
          </nav>
          <div className="site-header__cta">
            <a className="btn btn--primary btn--sm site-header__enquiry" href={CONTACT_HREF}>
              <span>{nav.cta}</span>
            </a>
            <a className="btn btn--line btn--sm site-header__call" href={`tel:${contact.phoneTel}`}>
              <span>{nav.call}</span>
            </a>
            <button
              id="menu-opener"
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <span className="menu-btn__bars" aria-hidden="true" />
              <span>{nav.menu}</span>
              <span className="visually-hidden">{nav.openMenu}</span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} active={active} nav={nav} contact={contact} brand={brand} />
    </>
  );
}
