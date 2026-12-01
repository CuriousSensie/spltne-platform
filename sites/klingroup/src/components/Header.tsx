"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/LogoMark";
import { ROUTES } from "@/lib/site";
import { track } from "@/lib/track";
import type { Content } from "@/lib/types";

interface Props {
  nav: Content["nav"];
  contact: Content["contact"];
  brand: Content["brand"];
}

export function Header({ nav, contact, brand }: Props) {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Pages other than references are not reachable in this preview: shown as plain text, no link.
  const links: { href?: string; label: string }[] = [
    { href: ROUTES.references, label: nav.references },
    { label: nav.about },
    { label: nav.contact },
  ];
  const isCurrent = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !menuRef.current) return;
      const f = menuRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!f.length) return;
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
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const logo = (
    <Link className="logo" href={ROUTES.home} aria-label={brand.homeLabel}>
      <LogoMark className="logo__mark" />
      <span className="logo__word">{brand.name.toUpperCase()}</span>
    </Link>
  );

  return (
    <>
      <aside className="util" aria-label={nav.utilBar}>
        <div className="container util__in">
          <ul className="util__list">
            <li>
              <a href={`tel:${contact.phoneTel}`} onClick={() => track("tel_click")}>
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} onClick={() => track("mail_click")}>
                {contact.email}
              </a>
            </li>
          </ul>
          <span>
            {contact.street}, {contact.city}
          </span>
        </div>
      </aside>
      <header className="site-header" data-compact={compact}>
        <div className="container site-header__in">
          {logo}
          <nav className="nav" aria-label={nav.mainNav}>
            {links.map((l) =>
              l.href ? (
                <Link key={l.label} href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined}>
                  {l.label}
                </Link>
              ) : (
                <span key={l.label} className="nav__static">
                  {l.label}
                </span>
              ),
            )}
          </nav>
          <div className="site-header__cta">
            <a className="btn" href={`tel:${contact.phoneTel}`} onClick={() => track("tel_click")}>
              {contact.phoneDisplay}
            </a>
          </div>
          <button ref={openerRef} type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
            <span className="menu-btn__bars" aria-hidden="true" />
            <span>{nav.menu}</span>
            <span className="visually-hidden">{nav.openMenu}</span>
          </button>
        </div>
      </header>

      <div ref={menuRef} id="mobile-menu" className="menu" data-open={open} role="dialog" aria-modal="true" aria-label={nav.mobileNav}>
        <div className="menu__top">
          {logo}
          <button ref={closeRef} type="button" className="menu-btn" onClick={close}>
            <span>{nav.closeMenu}</span>
          </button>
        </div>
        <nav className="menu__nav" aria-label={nav.mobileNav}>
          {links.map((l, i) =>
            l.href ? (
              <Link key={l.label} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </Link>
            ) : (
              <span key={l.label} className="nav__static">
                <span>{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </span>
            ),
          )}
        </nav>
        <div className="menu__foot">
          <a href={`tel:${contact.phoneTel}`} tabIndex={open ? 0 : -1} onClick={() => track("tel_click")}>
            {contact.phoneDisplay}
          </a>
          <a href={`mailto:${contact.email}`} tabIndex={open ? 0 : -1}>
            {contact.email}
          </a>
          <span>
            {contact.street}, {contact.city}
          </span>
        </div>
      </div>

      <nav className="bar-mobile" aria-label={nav.quickBar}>
        <a href={`tel:${contact.phoneTel}`} onClick={() => track("tel_click")}>
          {nav.callShort}
        </a>
      </nav>
    </>
  );
}
