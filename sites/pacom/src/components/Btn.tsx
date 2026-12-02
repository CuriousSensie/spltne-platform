import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";

export type BtnVariant = "primary" | "secondary" | "onDark" | "onDarkOutline";

interface Props {
  href: string;
  variant?: BtnVariant;
  children: ReactNode;
  icon?: "phone" | "arrow";
  className?: string;
  ariaLabel?: string;
}

export function btnClass(variant: BtnVariant = "primary", extra?: string): string {
  return `btn btn--${variant}${extra ? ` ${extra}` : ""}`;
}

/** Link styled as a button. Real anchors only: every action goes to an in-page anchor, tel: or mailto:. */
export function Btn({ href, variant = "primary", children, icon, className, ariaLabel }: Props) {
  return (
    <a className={btnClass(variant, className)} href={href} aria-label={ariaLabel}>
      {icon === "phone" ? <Icon name="phone" size={18} /> : null}
      <span>{children}</span>
      {icon === "arrow" ? <Icon name="arrow" size={18} /> : null}
    </a>
  );
}
