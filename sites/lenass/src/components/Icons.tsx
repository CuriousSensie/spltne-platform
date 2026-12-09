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

/** Small swoosh arc, the brand's own shape, used before eyebrows. */
export function ArcMark() {
  return (
    <svg {...base} viewBox="0 0 28 14" width="28" height="14" strokeWidth={3}>
      <path d="M2 12C6 4 16 1 26 3" />
    </svg>
  );
}

export function QuoteIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 40 32" width="34" height="27" fill="currentColor">
      <path d="M0 32V19C0 8 5 2 15 0l1.6 4.6C11 6.4 9 10 9 14h7v18H0Zm23 0V19C23 8 28 2 38 0l1.6 4.6C34 6.4 32 10 32 14h7v18H23Z" />
    </svg>
  );
}

export function TickIcon() {
  return (
    <svg {...base} viewBox="0 0 24 24" width="14" height="14" strokeWidth={3}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}
