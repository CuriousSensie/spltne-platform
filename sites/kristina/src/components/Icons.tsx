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

export function Glint() {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 56" width="60" height="56" fill="currentColor">
      <path d="M22 8Q24 29 44 32Q24 34 22 56Q20 34 0 32Q20 29 22 8M48 0Q49 12 60 13Q49 14 48 26Q47 14 36 13Q47 12 48 0"/>
    </svg>
  );
}

export function Pointer() {
  return (
    <svg {...base} viewBox="0 0 50 104" width="50" height="104" strokeWidth="2.5" preserveAspectRatio="none">
      <path d="M32 3C10 9 7 36 23 35S29 11 13 29Q-10 53 29 98M13 94 31 100 31 81" />
    </svg>
  );
}

export function Lock() {
  return (
    <svg {...base} viewBox="0 0 48 48" width="48" height="48" strokeWidth="3">
      <rect x="8" y="18" width="32" height="26" rx="6" fill="#ffda38" />
      <path d="M14 18v-5a10 10 0 0 1 20 0v5M24 30v6"/>
      <circle cx="24" cy="29" r="2" fill="currentColor"/>
    </svg>
  );
}
