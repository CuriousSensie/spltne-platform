"use client";

import Image from "next/image";
import { useState } from "react";
import dars from "@/assets/dars.jpg";
import cgp from "@/assets/cgp.png";
import sep from "@/assets/sep.png";
import zrsz from "@/assets/zrsz.png";
import type { WebsiteContent } from "@/content";
import { Arrow } from "./Icons";

export function References({ copy }: { copy: WebsiteContent["references"] }) {
  const [active, setActive] = useState(0);
  const { quotes } = copy;
  const item = quotes[active] ?? quotes[0];
  const show = (step: number) => setActive((active + step + quotes.length) % quotes.length);

  return (
    <section data-section="reference" aria-labelledby="references" className="proof">
      <div className="wrap proofGrid">
        <div>
          <h2 id="references">{copy.title}</h2>
          <div className="marks">
            <span><Image src={dars} alt={copy.dars} fill sizes="150px" /></span>
            <span><Image src={sep} alt={copy.sep} fill sizes="112px" /></span>
            <span><Image src={cgp} alt={copy.cgp} fill sizes="100px" /></span>
            <span><Image src={zrsz} alt={copy.zrsz} fill sizes="110px" /></span>
          </div>
        </div>
        {item && <div className="voice">
          <svg aria-hidden="true" viewBox="0 0 84 70" fill="var(--yellow)">
            <path id="quote" d="M0 70V43Q0 7 38 0v15Q17 22 17 37h20v33Z"/>
            <use href="#quote" x="46" />
          </svg>
          <div aria-live="polite">
            <figure key={item.author}>
              <blockquote>{item.quote}</blockquote>
              <figcaption>{item.author}</figcaption>
            </figure>
          </div>
          {quotes.length > 1 && <div className="paging">
            <button type="button" onClick={() => show(-1)} aria-label={copy.prev}><Arrow /></button>
            <button type="button" onClick={() => show(1)} aria-label={copy.next}><Arrow /></button>
          </div>}
        </div>}
      </div>
    </section>
  );
}
