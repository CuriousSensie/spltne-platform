import Image from "next/image";
import { FOCUS, PHOTOS } from "@/lib/images";
import type { PhotoKey } from "@/lib/site";

interface Props {
  k: PhotoKey;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Decorative use: empty alt and hidden from assistive tech. */
  decorative?: boolean;
}

/**
 * One client photograph, untouched (no filter or grade), with its focal point.
 * If the file is missing it renders a ruled-paper placeholder labelled with the alt text, never a broken image.
 */
export function Photo({ k, alt, sizes, priority, className, decorative }: Props) {
  const src = PHOTOS[k];
  const cls = `photo${className ? ` ${className}` : ""}`;
  if (!src) {
    return (
      <div className={`${cls} photo--ruled`} role={decorative ? undefined : "img"} aria-label={decorative ? undefined : alt}>
        {decorative ? null : <span>{alt}</span>}
      </div>
    );
  }
  return (
    <div className={cls}>
      <Image
        src={src}
        alt={decorative ? "" : alt}
        aria-hidden={decorative ? true : undefined}
        fill
        sizes={sizes}
        priority={priority}
        style={{ objectPosition: FOCUS[k] }}
      />
    </div>
  );
}
