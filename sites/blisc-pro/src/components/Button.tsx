import type { ReactNode } from "react";

type Variant = "solid" | "ghost" | "onNavy";

interface Props {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  /** Opens in a new tab with rel="noopener noreferrer". */
  external?: boolean;
  large?: boolean;
}

/** Pill link-button. Always an anchor: every action on this page is a link (`tel:`, `mailto:` or `#anchor`). */
export function Button({ href, variant = "solid", children, className, external, large }: Props) {
  const cls = ["btn", `btn--${variant}`, large ? "btn--lg" : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <a className={cls} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
