import { LogoMark } from "@/components/LogoMark";
import { Photo } from "@/components/Photo";

/** Hero photo with a slow light sweep and the LK mark. Photo alt comes from content. */
export function HeroArt({ caption, alt }: { caption: string; alt: string }) {
  return (
    <div className="hero__art">
      <Photo name="stairSkylight" alt={alt} ratio="4 / 5.2" sizes="(min-width: 960px) 34vw, 92vw" priority reveal={false} position="62% 50%" shape="media" />
      <div className="hero__sweep" aria-hidden="true" />
      <LogoMark className="hero__mark" />
      <span className="hero__caption">{caption}</span>
    </div>
  );
}
