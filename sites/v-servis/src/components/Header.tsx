"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";
import { ROUTES } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  nav: Content["nav"];
  contact: Content["contact"];
  brand: Content["brand"];
}

/**
 * Logo, the blog, and the phone number as a blue button that dials on tap.
 * (The other pages were removed on purpose; on phones the call button lives in the bottom bar.)
 */
export function Header({ nav, contact, brand }: Props) {
  const pathname = usePathname();
  const [small, setSmall] = useState(false);
  const onBlog = pathname === ROUTES.blog || pathname.startsWith(`${ROUTES.blog}/`);

  useEffect(() => {
    const onScroll = () => setSmall(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`site-header${small ? " is-small" : ""}`}>
        <div className="container site-header__row">
          <Link href={ROUTES.home} className="logo" aria-label={nav.home}>
            <Image src={logo} alt={brand.logoAlt} priority height={120} />
          </Link>
          <nav className="nav" aria-label={nav.mainNav}>
            <ul>
              <li>
                <Link href={ROUTES.blog} aria-current={onBlog ? "page" : undefined}>
                  {nav.blog}
                </Link>
              </li>
            </ul>
          </nav>
          <a className="btn btn--sm header-call" href={`tel:${contact.phoneTel}`} aria-label={contact.callButton}>
            {contact.phoneDisplay}
          </a>
        </div>
      </header>

      <div className="mobile-bar">
        <a className="btn" href={`tel:${contact.phoneTel}`}>
          {contact.callButton}
        </a>
      </div>
    </>
  );
}
