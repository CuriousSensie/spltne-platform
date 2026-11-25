import Image from "next/image";
import { FOCUS, PHOTOS } from "@/lib/images";
import type { PhotoKey } from "@/lib/site";

interface Props {
  k: PhotoKey;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  reveal?: boolean;
}

/** One photograph with the shared grade, focal point and art-directed crop from its container. */
export function Photo({ k, alt, sizes, priority, className, reveal }: Props) {
  return (
    <div
      className={`photo${reveal ? " photo--mask" : ""}${className ? ` ${className}` : ""}`}
      data-reveal={reveal ? "photo" : undefined}
    >
      <Image src={PHOTOS[k]} alt={alt} fill sizes={sizes} priority={priority} style={{ objectPosition: FOCUS[k] }} />
    </div>
  );
}
