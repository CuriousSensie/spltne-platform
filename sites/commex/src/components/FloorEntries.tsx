import { Plate } from "@/components/Plate";
import { SectionHead } from "@/components/SectionHead";
import type { ImgKey } from "@/lib/images";
import type { Content } from "@/lib/types";

const PLATE_IMAGES: ImgKey[] = ["tlaA", "tlaB", "tlaC"];

/** Floors and stone: numbered entries on the left, three staggered plates on the right. */
export function FloorEntries({ tla, plateLabel }: { tla: Content["tla"]; plateLabel: string }) {
  return (
    <section id="tla" className="s s--paper tla" aria-labelledby="tla-title">
      <div className="container">
        <SectionHead id="tla-title" eyebrow={tla.eyebrow} dim={tla.dim} title={tla.title} lead={tla.lead} />
        <div className="tla__grid">
          <ol className="tla__list" role="list">
            {tla.items.map((item, i) => (
              <li key={item.name} className="tla__item rv">
                <span className="tla__n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="h3">{item.name}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="tla__plates">
            {tla.plates.map((p, i) => (
              <Plate
                key={p.caption}
                className={`tla__plate tla__plate--${i}`}
                image={PLATE_IMAGES[i] ?? "tlaA"}
                alt={p.alt}
                caption={p.caption}
                label={plateLabel}
                ratio="3 / 2"
                sizes={i === 0 ? "(max-width: 900px) 92vw, 560px" : "(max-width: 900px) 70vw, 340px"}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
