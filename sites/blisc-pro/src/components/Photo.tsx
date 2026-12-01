import Image, { type StaticImageData } from "next/image";

interface Props {
  src: StaticImageData;
  alt: string;
  /** Focal point as CSS object-position, e.g. "50% 30%". */
  focal?: string;
  sizes: string;
}

/** Used only when a service has a real photo (none ship today). Imported images, never remote. */
export function Photo({ src, alt, focal = "50% 50%", sizes }: Props) {
  return <Image className="photo" src={src} alt={alt} sizes={sizes} style={{ objectPosition: focal }} />;
}
