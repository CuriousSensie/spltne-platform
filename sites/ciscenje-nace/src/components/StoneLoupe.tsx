"use client";

import Image from "next/image";
import { useState } from "react";
import stoneWork from "@/assets/nace-profile-03.jpg";
import type { SiteContent } from "@/content";

const details = ["grinder", "marks"] as const;

export function StoneLoupe({
  hero,
  credit,
}: {
  hero: SiteContent["hero"];
  credit: SiteContent["work"]["credit"];
}) {
  const [active, setActive] = useState<(typeof details)[number]>("grinder");

  return (
    <figure className="plate" data-detail={active}>
      <div className="plate__photo">
        <Image
          className="plate__original"
          src={stoneWork}
          alt={hero.photoAlt}
          sizes="(max-width: 620px) 90vw, (max-width: 880px) 50vw, 350px"
          preload
        />
        <span className="plate__pointer" aria-hidden="true" />
      </div>
      <div className="plate__inspection">
        <div className="plate__lens" aria-hidden="true">
          <Image src={stoneWork} alt="" unoptimized />
        </div>
        <div className="plate__panel">
          <h2 id="loupe-title">{hero.detailTitle}</h2>
          <div className="plate__picker" role="group" aria-labelledby="loupe-title">
            {details.map((detail) => (
              <button
                key={detail}
                type="button"
                aria-pressed={active === detail}
                onClick={() => setActive(detail)}
              >
                <span className="plate__dot" aria-hidden="true" />
                {hero[detail].label}
              </button>
            ))}
          </div>
          <p className="plate__description" aria-live="polite">{hero[active].description}</p>
        </div>
      </div>
      <figcaption className="plate__caption">
        <span>{hero.photoCaption}</span>
        <span>{credit}</span>
      </figcaption>
    </figure>
  );
}
