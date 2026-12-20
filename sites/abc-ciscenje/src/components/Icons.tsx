import type { WebsiteContent } from "@/content";

type Details = WebsiteContent["identity"];

export function Phone() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M5 3h4l1.5 5L8 10a15 15 0 0 0 6 6l2-2.5 5 1.5v4q0 2-2 2A17 17 0 0 1 3 5q0-2 2-2Z"/>
  </svg>;
}

export function Call({ details, short = false }: { details: Details; short?: boolean }) {
  return <a className="action call" data-track href={`tel:${details.tel}`} aria-label={short ? `${details.call} ${details.phone}` : undefined}>
    <Phone />{!short && <span>{details.call}{" "}</span>}{details.phone}
  </a>;
}

export function Mail({ details, topic, label }: { details: Details; topic?: string; label: string }) {
  const subject = topic ? `?subject=${encodeURIComponent(`${details.subject} – ${topic}`)}` : "";
  return <a className="action mail" href={`mailto:${details.email}${subject}`}>
    <svg aria-hidden="true" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>
    </svg>
    {label}
  </a>;
}

export function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none">
    <path d="M3 12h17m-7-7 7 7-7 7"/>
  </svg>;
}

export function Clip() {
  return <svg aria-hidden="true" viewBox="0 0 50 80">
    <g stroke="var(--ink)" strokeWidth="2">
      <rect x="12" y="5" width="26" height="70" rx="7" fill="#a7c1c0"/>
      <path d="M14 8h9v63h-9z" fill="white" stroke="none"/>
      <path d="M9 20Q9 8 20 8h7q14 0 16 14l4 16q1 6-3 13l-9 15q-4 7-13 7T8 65L3 51q-2-6 0-11Z" fill="var(--yellow)"/>
      <path d="M4 51q20 22 41-3l-10 18q-4 7-13 7T8 65Z" fill="#eca700" stroke="none"/>
      <circle cx="24" cy="41" r="12" fill="var(--ink)"/>
      <path d="M18 38h12m-12 6h12" stroke="white"/>
      <path d="m19 21 5-5 5 5m-10 38 5 5 5-5" fill="none"/>
    </g>
  </svg>;
}
