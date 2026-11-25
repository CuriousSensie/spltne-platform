import Link from "next/link";
import { ROUTES } from "@/lib/site";
import { Title } from "./Title";

interface Crumb {
  href: string;
  label: string;
}

interface Props {
  eyebrow: string;
  title: { before: string; em?: string | undefined; after?: string | undefined };
  lead?: string;
  crumbs?: readonly Crumb[];
  homeLabel: string;
  current?: string;
  size?: "xl" | "l";
  children?: React.ReactNode;
}

export function PageHead({ eyebrow, title, lead, crumbs, homeLabel, current, size = "xl", children }: Props) {
  return (
    <div className="container page-head">
      <nav aria-label={homeLabel}>
        <ol className="crumbs">
          <li>
            <Link href={ROUTES.home}>{homeLabel}</Link>
          </li>
          {crumbs?.map((c) => (
            <li key={c.href}>
              <Link href={c.href}>{c.label}</Link>
            </li>
          ))}
          {current ? <li aria-current="page">{current}</li> : null}
        </ol>
      </nav>
      <span className="eyebrow" data-reveal>
        {eyebrow}
      </span>
      <h1 className="display" style={{ fontSize: size === "xl" ? "var(--step-5)" : "var(--step-4)" }} data-reveal>
        <Title t={title} />
      </h1>
      {lead ? (
        <p className="lead" data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
          {lead}
        </p>
      ) : null}
      {children}
    </div>
  );
}
