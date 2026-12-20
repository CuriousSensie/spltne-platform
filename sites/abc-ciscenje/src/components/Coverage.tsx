"use client";

import Image from "next/image";
import { useState } from "react";
import ljubljana from "@/assets/ljubljana.jpg";
import novo from "@/assets/novo.png";
import maribor from "@/assets/maribor.png";
import koper from "@/assets/koper.jpg";
import { outline } from "@/lib/outline";
import type { WebsiteContent } from "@/content";
import { Mail } from "./Icons";

const places = [
  { key: "novo", image: novo, x: 444, y: 370 },
  { key: "ljubljana", image: ljubljana, x: 296, y: 304 },
  { key: "maribor", image: maribor, x: 569, y: 132 },
  { key: "koper", image: koper, x: 106, y: 481 },
] as const;

export function Coverage({ coverage: copy, identity }: Pick<WebsiteContent, "coverage" | "identity">) {
  const [selected, setSelected] = useState<typeof places[number]>(places[2]);
  const city = copy[selected.key];
  const { x, y } = selected;

  return <section className="coverage" data-section="kraji" aria-labelledby="regions">
    <div className="wrap destination">
      <div className="routeIntro">
        <h2 id="regions">{copy.title}</h2>
        <p>{copy.intro}</p>
      </div>
      <div className="map" role="group" aria-label={copy.hint}>
        <svg aria-hidden="true" viewBox="0 0 800 544">
          <defs>
            <pattern id="dots" patternUnits="userSpaceOnUse" width="12" height="12">
              <circle cx="6" cy="6" r="2" fill="#fff" opacity=".23" />
            </pattern>
          </defs>
          <path d={outline} transform="translate(0 10)" fill="var(--ink)" opacity=".55" />
          <path d={outline} stroke="white" strokeWidth="3" fill="var(--leaf)" />
          <path d={outline} fill="url(#dots)" />
          <path key={selected.key} className="route" d={`M458 466Q${selected.key === "maribor" ? 245 : x - 145} ${y - 65} ${x} ${y}`}
            fill="none" stroke="var(--yellow)" strokeWidth="6" pathLength={1} />
          <circle cx="458" cy="466" r="14" stroke="var(--yellow)" strokeWidth="6" fill="var(--ink)"/>
        </svg>
        <span className="base">{copy.base}</span>
        {places.map(place => (
          <button key={place.key} type="button" className={place.key} aria-pressed={place.key === selected.key}
            style={{ left: place.x / 8 + "%", top: place.y / 544 * 100 + "%" }}
            onClick={() => setSelected(place)}>
            {copy[place.key].name}
          </button>
        ))}
      </div>
      <div className="postcard">
        <div aria-live="polite">
          <figure key={selected.key}>
            <Image src={selected.image} alt={city.alt} fill sizes="(max-width:860px) 90vw, 440px"/>
            <figcaption>{city.name}</figcaption>
          </figure>
        </div>
        <Mail details={identity} topic={city.name} label={copy.action} />
      </div>
    </div>
  </section>;
}
