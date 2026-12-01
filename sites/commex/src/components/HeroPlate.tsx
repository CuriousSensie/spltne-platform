import Image from "next/image";
import { MAX_HEIGHT, RULER_TICKS } from "@/data/doseg";
import { IMG } from "@/lib/images";
import type { Content } from "@/lib/types";

const BLUR = "blur" as const;

interface Props {
  hero: Content["hero"];
  unit: string;
}

/** Hero photo plate (Sl. 01) with the five-tick height ruler on its right edge: a teaser for the Višinomer. */
export function HeroPlate({ hero, unit }: Props) {
  return (
    <figure className="hplate">
      <div className="hplate__row">
        <div className="plate__frame hplate__frame">
          <Image
            src={IMG.hero}
            alt={hero.photoAlt}
            fill
            priority
            quality={80}
            placeholder={BLUR}
            sizes="(max-width: 900px) 80vw, 460px"
            style={{ objectFit: "cover", objectPosition: "85% 20%" }}
          />
        </div>
        <div className="hruler" role="img" aria-label={hero.rulerLabel}>
          <Image className="hruler__smiley" src={IMG.logo} alt="" width={48} height={48} sizes="48px" />
          <div className="hruler__scale" aria-hidden="true">
            <span className="hruler__line" />
            {RULER_TICKS.map((h) => (
              <span
                key={h}
                className={`hruler__tag${h === MAX_HEIGHT ? " hruler__tag--top" : ""}`}
                style={{ bottom: `${(h / MAX_HEIGHT) * 100}%` }}
              >
                <i className="hruler__tick" />
                <b>
                  {h}
                  <small>{unit}</small>
                </b>
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="plate__cap">
        <span className="plate__no">{hero.plateLabel}</span> · {hero.photoCaption}
      </figcaption>
    </figure>
  );
}
