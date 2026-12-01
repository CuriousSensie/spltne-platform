import type { Content } from "@/lib/types";

/** Inline SVG lock-up: roof, sparkle, "Blišč" and "PRO". Text from content; colours via `--logo-ink` and the orange token. */
export function LogoMark({ brand, className }: { brand: Content["brand"]; className?: string }) {
  return (
    <svg viewBox="0 3 146 34" role="img" aria-label={brand.logoAlt} className={className ? `logo ${className}` : "logo"}>
      <path d="M3 27 L20 8 L37 27" fill="none" stroke="var(--orange-500)" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M28.5 17.4 V10 H33.3 V22.4" fill="none" stroke="var(--orange-500)" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
      <g transform="translate(20 20) scale(0.5)" fill="var(--orange-500)">
        <path d="M0 -11 C0.9 -3.6 3.6 -0.9 11 0 C3.6 0.9 0.9 3.6 0 11 C-0.9 3.6 -3.6 0.9 -11 0 C-3.6 -0.9 -0.9 -3.6 0 -11 Z" />
      </g>
      <text x="46" y="31" style={{ fontFamily: "var(--ff-display)" }} fontWeight="800" fontSize="27" letterSpacing="0.01em" fill="var(--logo-ink)">
        {brand.name}
      </text>
      <text x="114.5" y="19" style={{ fontFamily: "var(--ff-display)" }} fontWeight="800" fontSize="11" letterSpacing="0.16em" fill="var(--logo-pro)">
        {brand.pro}
      </text>
    </svg>
  );
}
