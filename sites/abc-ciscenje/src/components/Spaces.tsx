"use client";

import Image from "next/image";
import { useState } from "react";
import build from "@/assets/build.jpg";
import house from "@/assets/house.jpg";
import garden from "@/assets/garden.jpeg";
import type { WebsiteContent } from "@/content";

export function Spaces({ copy }: { copy: WebsiteContent["spaces"] }) {
  const [open, setOpen] = useState<number | null>(0);
  const spaces = [copy.factory, copy.house, copy.garden];
  return <section className="spaces wrap" data-section="prostori" aria-labelledby="more">
    <h2 id="more">{copy.title}</h2>
    <div className="shutters">
      {[build, house, garden].map((photo, index) => {
        const item = spaces[index];
        if (!item) return null;
        const expanded = open === index;
        const id = `panel-${index}`;
        return <article key={photo.src} data-active={expanded}>
          <Image src={photo} alt={item.alt} fill sizes="(max-width: 860px) 100vw, 50vw"/>
          <h3>
            <button aria-expanded={expanded} aria-controls={id} type="button"
              onClick={() => setOpen(expanded ? null : index)}>
              {item.name}<span aria-hidden="true" />
            </button>
          </h3>
          <p id={id} hidden={!expanded}>{item.description}</p>
        </article>;
      })}
    </div>
  </section>;
}
