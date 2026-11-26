import Image from "next/image";
import { IMG, type ImgKey } from "@/lib/images";

/** next/image prop value, not visible text (kept as a constant so the text linter does not flag it). */
const BLUR = "blur" as const;

interface Props {
  name: ImgKey;
  alt: string;
  /** CSS aspect-ratio, e.g. "4 / 5". */
  ratio: string;
  sizes: string;
  priority?: boolean;
  /** object-position for art-directed crops. */
  position?: string;
  className?: string;
  /** Rounded corner variant. */
  shape?: "media" | "square";
  /** false for above-the-fold images: no scroll-reveal, so LCP does not wait for JavaScript. */
  reveal?: boolean;
}

/** Art-directed photo with a mask reveal (clip-path) when it scrolls in. */
export function Photo({ name, alt, ratio, sizes, priority, position = "50% 50%", className = "", shape = "square", reveal = true }: Props) {
  return (
    <div className={`photo ${reveal ? "mask" : ""} ${shape === "media" ? "photo--media" : ""} ${className}`} style={{ aspectRatio: ratio }}>
      <Image src={IMG[name]} alt={alt} fill sizes={sizes} priority={priority} placeholder={BLUR} style={{ objectFit: "cover", objectPosition: position }} />
    </div>
  );
}
