import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;

export const PhoneIcon = (p: P) => (
  <svg {...base} {...p}><path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 5.9 5.9l1.3-2 4 1.6V18a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
);
export const MailIcon = (p: P) => (
  <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 6 8-6" /></svg>
);
export const PinIcon = (p: P) => (
  <svg {...base} {...p}><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const SofaIcon = (p: P) => (
  <svg {...base} {...p}><path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" /><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3Z" /><path d="M6 17v2M18 17v2" /></svg>
);
export const ChairIcon = (p: P) => (
  <svg {...base} {...p}><path d="M7 3h10l-1 9H8Z" /><path d="M6 12h12v3H6Z" /><path d="M8 15v6M16 15v6" /></svg>
);
export const BedIcon = (p: P) => (
  <svg {...base} {...p}><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" /><circle cx="7" cy="11" r="1.8" /></svg>
);
export const RugIcon = (p: P) => (
  <svg {...base} {...p}><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 6v12M17 6v12M3 10h4M3 14h4M17 10h4M17 14h4" /></svg>
);
export const CarIcon = (p: P) => (
  <svg {...base} {...p}><path d="M4 16v-4l2-5h12l2 5v4Z" /><path d="M4 12h16" /><circle cx="7.5" cy="16.5" r="1.8" /><circle cx="16.5" cy="16.5" r="1.8" /></svg>
);
export const HomeIcon = (p: P) => (
  <svg {...base} {...p}><path d="M4 11 12 4l8 7v9H4Z" /><path d="M10 20v-5h4v5" /></svg>
);
export const ArrowsIcon = (p: P) => (
  <svg {...base} strokeWidth={2.4} {...p}><path d="m8 7-5 5 5 5M16 7l5 5-5 5" /></svg>
);
export const QuoteIcon = (p: P) => (
  <svg width="44" height="34" viewBox="0 0 44 34" aria-hidden="true" focusable="false" {...p}>
    <path fill="currentColor" d="M0 34V19C0 8 6 1.5 16 0v6.5C11 8 9 11 9 15h8v19Zm25 0V19C25 8 31 1.5 41 0v6.5c-5 1.5-7 4.500-7 8.500h8v19Z" />
  </svg>
);

export const ICONS = { sofa: SofaIcon, chair: ChairIcon, bed: BedIcon, rug: RugIcon, car: CarIcon, home: HomeIcon } as const;
export type IconKey = keyof typeof ICONS;
export const isIconKey = (k: string): k is IconKey => k in ICONS;
