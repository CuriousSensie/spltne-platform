import Image from "next/image";
import { SectionHead } from "@/components/SectionHead";
import { IMG } from "@/lib/images";
import type { Content } from "@/lib/types";

const BLUR = "blur" as const;

export function Podjetje({ podjetje, plaqueAlt }: { podjetje: Content["podjetje"]; plaqueAlt: string }) {
  return (
    <section id="podjetje" className="s s--white podjetje" aria-labelledby="podjetje-title">
      <div className="container">
        <SectionHead id="podjetje-title" eyebrow={podjetje.eyebrow} title={podjetje.title} />
        <div className="podjetje__grid">
          <div className="podjetje__text">
            <p className="lead rv">{podjetje.p1}</p>
            <p className="rv">{podjetje.p2}</p>
            <p className="rv">{podjetje.p3}</p>
          </div>
          <div className="podjetje__side">
            <figure className="pull rv">
              <blockquote>
                <span className="pull__mark" aria-hidden="true">
                  „
                </span>
                {podjetje.quote}
              </blockquote>
              <figcaption>{podjetje.quoteSource}</figcaption>
            </figure>
            <div className="plaque rv">
              <span className="plaque__tile">
                <Image src={IMG.ozs} alt={plaqueAlt} width={120} height={49} sizes="120px" placeholder={BLUR} />
              </span>
              <div>
                <p className="plaque__title">{podjetje.plaque.title}</p>
                <p className="plaque__text">{podjetje.plaque.text}</p>
              </div>
            </div>
          </div>
        </div>
        {podjetje.brands.items.length > 0 ? (
          <div className="podjetje__brands">
            <h3 className="h3">{podjetje.brands.title}</h3>
            <ul className="names" role="list">
              {podjetje.brands.items.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
