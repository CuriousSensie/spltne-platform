import type { Copy } from "@/content";

const paths = {
  tel: "M4 3h4l2 5-3 2c1 3 4 6 7 7l2-3 5 2v4q0 2-3 2C9 21 3 15 2 6q0-3 2-3z",
  mail: "M2 5h20v14H2z M2 6l10 7 10-7",
  up: "M12 21V3m-7 7 7-7 7 7",
  save: "M12 2v13M6 9l6 6 6-6M3 16v5h18v-5",
  pin: "M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13z M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

type Business = Copy["business"];

export function Call({ business, label }: { business: Business; label?: string }) {
  return business.phone && business.tel ? (
    <a href={`tel:${business.tel}`} className="call"><Icon name="tel"/>{label}{label ? " " : null}{business.phone}</a>
  ) : null;
}

export function Mail({ business, label }: { business: Business; label?: string }) {
  return business.email ? (
    <a href={`mailto:${business.email}`} className="mail"><Icon name="mail"/>{label || business.email}</a>
  ) : null;
}
