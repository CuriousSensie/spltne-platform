"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import logo from "@/assets/logo.png";
import { quoteHref, ROUTES } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  nav: Content["nav"];
  contact: Content["contact"];
  brand: Content["brand"];
}

export function Header({ nav, contact, brand }: Props) {
  const pathname = usePathname();
  const [small, setSmall] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  const items = [
    { href: ROUTES.about, label: nav.about },
    { href: ROUTES.services, label: nav.services },
    { href: ROUTES.process, label: nav.process },
    { href: ROUTES.blog, label: nav.blog },
    { href: ROUTES.contact, label: nav.contact },
  ];
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setSmall(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    openRef.current?.focus();
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <div className="utility">
        <div className="container">
          <ul>
            <li>
              <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
          </ul>
          <span>
            {contact.street}, {contact.city}
          </span>
        </div>
      </div>
      <header className={`site-header${small ? " is-small" : ""}`}>
        <div className="container site-header__row">
          <Link href={ROUTES.home} className="logo" aria-label={nav.home}>
            <Image src={logo} alt={brand.logoAlt} priority height={92} />
          </Link>
          <nav className="nav" aria-label={nav.mainNav}>
            <ul>
              {items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} aria-current={isCurrent(i.href) ? "page" : undefined}>
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
            <a className="header-phone" href={`tel:${contact.phoneTel}`}>
              {contact.phoneDisplay}
            </a>
            <Link className="btn btn--sm" href={quoteHref()}>
              {nav.quote}
            </Link>
          </div>
          <button
            ref={openRef}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <i aria-hidden="true" />
            <span className="sr-only">{nav.openMenu}</span>
            <span aria-hidden="true">{nav.menu}</span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`menu${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={nav.mobileNav}
        inert={!open}
      >
        <div className="menu__top">
          <Image src={logo} alt="" height={80} />
          <button ref={closeRef} type="button" className="menu__close" onClick={close}>
            {nav.closeMenu}
          </button>
        </div>
        <nav aria-label={nav.mobileNav}>
          <ul>
            <li>
              <Link href={ROUTES.home} aria-current={pathname === "/" ? "page" : undefined}>
                {nav.breadcrumbHome}
              </Link>
            </li>
            {items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} aria-current={isCurrent(i.href) ? "page" : undefined}>
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__foot">
          <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>
            {contact.street}, {contact.city}
          </span>
        </div>
      </div>

      <div className="mobile-bar">
        <a className="btn btn--ghost" href={`tel:${contact.phoneTel}`}>
          {nav.callShort}
        </a>
        <Link className="btn" href={quoteHref()}>
          {nav.quoteShort}
        </Link>
      </div>
    </>
  );
}
