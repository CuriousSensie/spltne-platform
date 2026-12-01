import Image from "next/image";
import { HOME_HREF } from "@/data/site";
import { IMG } from "@/lib/images";
import type { Content } from "@/lib/types";

interface Props {
  brand: Content["brand"];
  /** Rendered size of the smiley in CSS px. The source is 142 px, so never go above 71. */
  size?: number;
  /** Footer: not a link. */
  asLink?: boolean;
  className?: string;
  priority?: boolean;
}

/** Smiley raster (crisp up to 71 px) plus a live-text wordmark lock-up: the source logo has no vector, so the name is set in type. */
export function Logo({ brand, size = 56, asLink = true, className = "", priority = false }: Props) {
  const inner = (
    <>
      <Image
        className="logo__mark"
        src={IMG.logo}
        alt={asLink ? "" : brand.logoAlt}
        width={size}
        height={size}
        sizes={`${size}px`}
        priority={priority}
      />
      <span className="logo__word">
        <span className="logo__name">{brand.name}</span>
        <span className="logo__sub">{brand.sub}</span>
      </span>
    </>
  );
  if (!asLink) return <div className={`logo ${className}`.trim()}>{inner}</div>;
  return (
    <a className={`logo ${className}`.trim()} href={HOME_HREF} aria-label={brand.homeLabel}>
      {inner}
    </a>
  );
}
