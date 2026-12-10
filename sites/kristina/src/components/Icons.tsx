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

export function LockIcon() {
  return (
    <svg {...base} viewBox="0 0 24 24" width="22" height="22">
      <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </svg>
  );
}

export function TickIcon() {
  return (
    <svg {...base} strokeWidth={3} viewBox="0 0 24 24" width="16" height="16">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/** The logo's water drop, as a plain shape (tip up, round belly). */
export const DROP_PATH = "M50 4C50 4 12 46 12 68a38 38 0 0 0 76 0C88 46 50 4 50 4Z";

export function DropMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d={DROP_PATH} fill="currentColor" />
    </svg>
  );
}

/** Four-point sparkle, as in the logo. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 0c.8 6.4 4.6 10.2 12 12-7.4 1.8-11.2 5.6-12 12-.8-6.4-4.6-10.2-12-12 7.4-1.8 11.2-5.6 12-12Z" fill="currentColor" />
    </svg>
  );
}
