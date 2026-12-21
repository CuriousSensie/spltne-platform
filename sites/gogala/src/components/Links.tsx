import type { ReactNode } from "react";

export function PhoneLink({ phone, children, className }: { phone: string; children: ReactNode; className: string }) {
  if (!phone.trim() || !children) return null;
  return (
    <a className={className} href={`tel:${phone}`} data-track>
      <span className="glyph glyph--phone" aria-hidden="true" />
      {children}
    </a>
  );
}

type Source = { url: string; label: string };

export function hasSourceLink(source: Source): boolean {
  return Boolean(source.label.trim()) && /^https?:\/\/[^\s]+$/i.test(source.url);
}

export function SourceLink({ source }: { source: Source }) {
  if (!hasSourceLink(source)) return null;
  return (
    <a className="source-link" href={source.url} target="_blank" rel="noreferrer">
      {source.label}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
