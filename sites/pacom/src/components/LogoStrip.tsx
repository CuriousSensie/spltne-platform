import Image from "next/image";
import type { StaticImageData } from "next/image";
import { REFERENCE_LOGOS } from "@/lib/images";
import { rv } from "@/lib/reveal";
import type { Content } from "@/lib/types";

interface Plate {
  name: string;
  src: StaticImageData;
}

/** Seven client logos on pure white plates, shown static in their own colours. Without all the images it falls back to a typographic list. */
export function LogoStrip({ trust }: { trust: Content["trust"] }) {
  if (trust.logos.length === 0) return null;
  const plates: Plate[] = [];
  for (const [i, logo] of trust.logos.entries()) {
    const src = REFERENCE_LOGOS[i];
    if (src) plates.push({ name: logo.name, src });
  }
  if (plates.length !== trust.logos.length) {
    return (
      <ul className="logolist" role="list" aria-label={trust.logosLabel}>
        {trust.logos.map((logo) => (
          <li key={logo.name}>{logo.name}</li>
        ))}
      </ul>
    );
  }
  return (
    // tabIndex: the row scrolls sideways on phones, so keyboard users must be able to focus it
    <ul className="logos" role="list" aria-label={trust.logosLabel} tabIndex={0}>
      {plates.map((p, i) => (
        <li key={p.name} className="logos__plate" {...rv(i)}>
          <Image src={p.src} alt={p.name} width={500} height={500} sizes="(min-width: 1024px) 170px, 150px" />
        </li>
      ))}
    </ul>
  );
}
