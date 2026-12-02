import type { ReactNode } from "react";
import { ArrowIcon, ExternalIcon } from "@/components/icons";

type Variant = "primary" | "hivis" | "line" | "link";

interface Props {
  href: string;
  variant?: Variant;
  children: ReactNode;
  /** Adds the arrow mark (links and buttons that move on) or the external mark. */
  icon?: "arrow" | "external";
  external?: boolean;
  className?: string;
}

/** All buttons are anchors (mailto:, tel:, #anchor): the page posts nothing. */
export function Button({ href, variant = "primary", children, icon, external, className = "" }: Props) {
  const rel = external ? "noopener noreferrer" : undefined;
  const target = external ? "_blank" : undefined;
  return (
    <a href={href} className={`btn btn--${variant} ${className}`.trim()} rel={rel} target={target}>
      <span>{children}</span>
      {icon === "arrow" ? <ArrowIcon className="btn__icon" /> : null}
      {icon === "external" ? <ExternalIcon className="btn__icon" /> : null}
    </a>
  );
}
