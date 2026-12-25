import Image, { type StaticImageData } from "next/image";
import type { Content } from "@/content";
import stgeorge from "@/assets/stgeorge.jpg";
import hero from "@/assets/hero.jpg";
import jurij from "@/assets/jurij.jpg";
import miklavz from "@/assets/miklavz.jpg";
import ozbolt from "@/assets/ozbolt.jpg";
import landscape from "@/assets/landscape.jpg";
import jubilee from "@/assets/jubilee.jpg";
import cover from "@/assets/cover.jpg";
import january from "@/assets/january.jpg";
import december from "@/assets/december.jpg";

const bundle: Record<string, StaticImageData> = {
  hero,
  stgeorge,
  jurij,
  miklavz,
  ozbolt,
  landscape,
  jubilee,
  cover,
  january,
  december,
};
type Photo = Content["photos"]["hero"];
export function Picture({ photo, sizes, priority = false }: { photo: Photo; sizes: string; priority?: boolean }) {
  const local = /^\/(?:[\w-]+\/)*[\w-]+\.(?:jpe?g|png|webp|avif)$/i.test(photo.src);
  const src = local ? photo.src : Object.hasOwn(bundle, photo.src) ? bundle[photo.src] : undefined;
  return src ? <Image src={src} alt={photo.alt} fill sizes={sizes} priority={priority} /> : null;
}
export function pdf(path: string) {
  return /^\/zvon\/[\w-]+\.pdf$/i.test(path) ? path : undefined;
}
export function external(url: string) {
  return url.startsWith("https://") ? url : undefined;
}

export function directions(place: string) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place);
}
const marks = {
  pin: "M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  out: "M5 19 19 5M6 5h13v13",
  phone: "M5 3h3l2 5-2.6 2a15 15 0 0 0 6.6 6.6l2-2.6 5 2v3q0 2-2 2A18 18 0 0 1 3 5q0-2 2-2Z",
  bell: "M10.6 4a1.5 1.5 0 1 1 2.8 0M3 19v-1c5-3 0-14 9-14s4 11 9 14v1ZM6 15.8h12M10 21q2 3 4 0M9 10q0-2 1.5-2.8M2 7l1 1m19-1-1 1",
  krst: "M2 11h20q-2 6-10 6T2 11ZM10 17q0 4-3 5h10q-3-1-3-5M12 1Q7 7 12 8Q17 7 12 1ZM5 4l1 2M19 4l-1 2",
  poroka: "M15 14a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0ZM11 9.3a6.5 6.5 0 1 1-1.9 3.3M12 1v3M6 2l2 2M18 2l-2 2",
  pogreb: "M12 1c-1 4-5 6 0 8 4-1 1-5 0-8Zm0 8v2M8 20v-9h8v9M5 20h14l-2 2H7ZM6 4l1 2m11-2-1 2M11 14v3",
  stik: "M2 9l10-8 10 8v12H2ZM2 9l10 7 10-7M2 21l7-7m13 7-7-7M12 5v6M10 7h4",
  book: "M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1",
  cross: "M12 1v22M5 8h14M10 1h4M10 23h4M5 6v4m14-4v4M8 4l1 1m7-1-1 1M8 12l1-1m7 1-1-1",
};
export function Icon({ name, size = 20 }: { name: keyof typeof marks; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={size > 26 ? 1 : 1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={marks[name]} />
    </svg>
  );
}
export function More({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="more">
      {label}
      <Icon name="arrow" />
    </a>
  );
}
export function Links({ t }: { t: Content }) {
  const pages = {
    "": t.brand.home,
    "#mase": t.mass.title,
    "gorjanski-zvon": t.archive.title,
    zakramenti: t.guides.title,
    cerkve: t.churches.title,
    zgodovina: t.history.title,
    skupnost: t.life.title,
    obnova: t.works.title,
    stik: t.office.title,
  };
  return (
    <nav aria-label={t.brand.directory}>
      {Object.entries(pages).map(([url, title]) => (
        <a key={url} href={"/" + url}>
          {title}
        </a>
      ))}
    </nav>
  );
}
