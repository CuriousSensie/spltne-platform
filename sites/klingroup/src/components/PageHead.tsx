import Link from "next/link";
import type { ReactNode } from "react";
import { Title } from "@/components/Title";
import { ROUTES } from "@/lib/site";
import type { Content, TitleValue } from "@/lib/types";

interface Props {
  nav: Content["nav"];
  trail: string;
  eyebrow: string;
  title: TitleValue;
  lead?: string;
  children?: ReactNode;
}

export function PageHead({ nav, trail, eyebrow, title, lead, children }: Props) {
  return (
    <section className="pagehead">
      <div className="container">
        <nav className="crumbs" aria-label={nav.crumbsLabel}>
          <Link href={ROUTES.home}>{nav.crumbHome}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{trail}</span>
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display t-h1">
          <Title value={title} />
        </h1>
        {lead ? <p className="lead">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}
