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

/** Tick mark. `pathLength` lets CSS draw it with stroke-dashoffset. */
export function TickIcon({ className }: { className?: string }) {
  return (
    <svg {...base} className={className} viewBox="0 0 24 24" width="16" height="16" strokeWidth={3}>
      <path d="m5 12.5 4.5 4.5L19 7.5" pathLength={1} />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg {...base} viewBox="0 0 24 24" width="18" height="18">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

/** Decorative soap bubbles (the motif from the company's own brand graphic). */
export function Bubbles({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 400 400" fill="none">
      <circle cx="90" cy="110" r="58" className="bub bub--a" />
      <circle cx="300" cy="70" r="34" className="bub bub--b" />
      <circle cx="330" cy="250" r="76" className="bub bub--a" />
      <circle cx="140" cy="300" r="26" className="bub bub--b" />
      <circle cx="220" cy="190" r="14" className="bub bub--b" />
    </svg>
  );
}
