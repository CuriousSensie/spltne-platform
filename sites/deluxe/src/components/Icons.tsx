const base = { "aria-hidden": true, focusable: false, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function PhoneIcon() {
  return (
    <svg {...base} viewBox="0 0 24 24" width="18" height="18">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg {...base} viewBox="0 0 24 24" width="18" height="18">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg {...base} viewBox="0 0 24 24" width="18" height="18">
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function TruckIcon() {
  return (
    <svg {...base} viewBox="0 0 24 24" width="18" height="18">
      <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </svg>
  );
}

/** Four-point sparkle from the logo. Decorative. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 24 24">
      <path fill="currentColor" d="M12 0c.9 7.3 4.2 10.9 12 12-7.8 1.1-11.1 4.7-12 12-.9-7.3-4.2-10.9-12-12C7.8 10.9 11.1 7.3 12 0Z" />
    </svg>
  );
}

/** The logo's roof (two gables, two windows, chimney) drawn as a line; the wave under it. Decorative. */
export function Roof({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 320 150" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 112 98 30l30 28M64 112 150 36l24-22 110 98" />
      <path d="M250 22V8h14v28" />
      <rect x="82" y="68" width="16" height="16" />
      <rect x="196" y="62" width="16" height="16" />
      <path d="M26 128c52-14 98 8 148-4s88-8 124-14" />
    </svg>
  );
}

/** Short wave, used as an underline. Decorative. */
export function Wave({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 120 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M2 7c14-8 24 6 38-1s24-6 38 0 24 5 40-2" />
    </svg>
  );
}
