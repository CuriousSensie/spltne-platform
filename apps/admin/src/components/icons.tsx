import type { ReactNode } from "react";

/** One drawn icon family: 16px grid, 1.75 stroke, round caps. */
function Icon({ children, size = 16 }: { children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export const IconChevron = () => <Icon><path d="m6 3.5 4.5 4.5L6 12.5" /></Icon>;
export const IconUp = () => <Icon><path d="M8 13V3.5M4 7.5 8 3.5l4 4" /></Icon>;
export const IconDown = () => <Icon><path d="M8 3v9.5M4 8.5l4 4 4-4" /></Icon>;
export const IconTrash = () => <Icon><path d="M2.5 4.5h11M6 4.5V3h4v1.5M4 4.5l.6 8.2a1 1 0 0 0 1 .8h4.8a1 1 0 0 0 1-.8l.6-8.2M6.5 7v3.5M9.5 7v3.5" /></Icon>;
export const IconPlus = () => <Icon><path d="M8 3v10M3 8h10" /></Icon>;
export const IconSearch = () => <Icon><circle cx="7" cy="7" r="4.25" /><path d="m10.5 10.5 3 3" /></Icon>;
export const IconCopy = () => <Icon><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" /></Icon>;
export const IconCheck = () => <Icon><path d="m3 8.5 3.2 3.2L13 4.5" /></Icon>;
export const IconExternal = () => <Icon><path d="M9 3h4v4M13 3 7.5 8.5M11 9v3.5a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1H7" /></Icon>;
export const IconArrowLeft = () => <Icon><path d="M13 8H3M7 4 3 8l4 4" /></Icon>;
export const IconArrowRight = () => <Icon><path d="M3 8h10M9 4l4 4-4 4" /></Icon>;
