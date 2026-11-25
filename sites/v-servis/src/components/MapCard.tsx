import type { Content } from "@/lib/types";

/**
 * Schematic location card drawn in SVG: no tracking, no third-party tiles.
 * It is deliberately abstract (no geography is claimed); the link opens a real map on click.
 */
export function MapCard({ page, contact }: { page: Content["contactPage"]; contact: Content["contact"] }) {
  return (
    <div className="map">
      <svg viewBox="0 0 640 400" role="img" aria-label={page.mapAlt}>
        <defs>
          <pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="var(--paper-3)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="640" height="400" fill="url(#mapgrid)" />
        <g fill="none" stroke="var(--paper-3)" strokeLinecap="round">
          <path d="M-20 300 C 140 280 260 340 420 250 S 600 190 680 210" strokeWidth="26" />
          <path d="M120 -20 L 210 420" strokeWidth="14" />
          <path d="M470 -20 C 450 120 520 260 500 420" strokeWidth="14" />
        </g>
        <g fill="none" stroke="var(--stone)" strokeLinecap="round" opacity="0.55">
          <path d="M-20 300 C 140 280 260 340 420 250 S 600 190 680 210" strokeWidth="1.2" strokeDasharray="2 9" />
          <path d="M0 120 H 640" strokeWidth="1" />
          <path d="M0 80 L 640 150" strokeWidth="1" />
        </g>
        <g transform="translate(320 198)">
          <circle r="46" fill="var(--cobalt)" opacity="0.1" />
          <circle r="26" fill="var(--cobalt)" opacity="0.18" />
          <path d="M0 -26 C 14 -26 22 -16 22 -6 C 22 10 0 28 0 28 C 0 28 -22 10 -22 -6 C -22 -16 -14 -26 0 -26 Z" fill="var(--cobalt)" />
          <circle cy="-7" r="7" fill="var(--paper)" />
        </g>
        <text x="320" y="262" textAnchor="middle" fontFamily="var(--f-display)" fontSize="22" fill="var(--ink)">
          {contact.street}
        </text>
        <text x="320" y="288" textAnchor="middle" fontFamily="var(--f-text)" fontSize="15" fill="var(--ink-soft)" letterSpacing="1.5">
          {contact.city}
        </text>
      </svg>
      <a className="link" href={contact.mapUrl} target="_blank" rel="noopener noreferrer" style={{ width: "fit-content", fontWeight: 600 }}>
        {page.mapLink} <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
