import Link from "next/link";
import type { ReactNode } from "react";

interface Props {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  arrow?: boolean;
  external?: boolean;
  onClick?: () => void;
}

/** Link styled as a button. Internal links use next/link; tel:/mailto:/external use a plain anchor. */
export function Btn({ href, children, variant = "solid", arrow = true, external, onClick }: Props) {
  const cls = variant === "ghost" ? "btn btn--ghost" : "btn";
  const inner = (
    <>
      {children}
      {arrow ? (
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      ) : null}
    </>
  );
  if (href.startsWith("/")) {
    return (
      <Link className={cls} href={href} onClick={onClick}>
        {inner}
      </Link>
    );
  }
  return (
    <a className={cls} href={href} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  );
}
