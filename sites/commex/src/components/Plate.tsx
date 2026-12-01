import Image from "next/image";
import { IMG, type ImgKey } from "@/lib/images";

/** next/image prop value, not visible text (a constant so the text linter does not flag the attribute). */
const BLUR = "blur" as const;

interface Props {
  image: ImgKey;
  alt: string;
  caption: string;
  /** "Sl." from content. The running number comes from a CSS counter in DOM order. */
  label: string;
  /** CSS aspect-ratio of the frame, e.g. "3 / 2". */
  ratio: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
  className?: string;
}

/** Numbered figure: 1 px ink frame, 6 px white mat, caption underneath. Photos are modest in size, so plates stay small. */
export function Plate({ image, alt, caption, label, ratio, sizes = "(max-width: 640px) 92vw, 560px", priority, position, className = "" }: Props) {
  return (
    <figure className={`plate rv ${className}`.trim()}>
      <div className="plate__frame" style={{ aspectRatio: ratio }}>
        <Image
          src={IMG[image]}
          alt={alt}
          fill
          sizes={sizes}
          quality={80}
          priority={priority}
          placeholder={BLUR}
          style={{ objectFit: "cover", objectPosition: position }}
        />
      </div>
      <figcaption className="plate__cap">
        <span className="plate__no">{label}</span> · {caption}
      </figcaption>
    </figure>
  );
}
