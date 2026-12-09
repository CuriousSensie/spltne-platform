import Image from "next/image";
import type { Content } from "@/lib/types";
import avla from "@/assets/delo-avla.jpg";
import sanitarije from "@/assets/delo-sanitarije.jpg";
import sedez from "@/assets/delo-sedez.jpg";
import stopnice from "@/assets/delo-stopnice.jpg";
import tapison from "@/assets/delo-tapison.jpg";
import { ArcMark } from "./Icons";
import { Title } from "./Title";

/** Same order as `work.tiles` in content.ts. */
const PHOTOS = [avla, sanitarije, sedez, stopnice, tapison];

/** Real stills and frames from the company's own videos, graded to the palette, with plain captions. */
export function Work({ t }: { t: Content }) {
  const w = t.work;
  return (
    <section className="work" data-section="delo" aria-labelledby="delo-h">
      <div className="wrap">
        <header className="sechead sechead--split">
          <div>
            <p className="eyebrow">
              <ArcMark />
              {w.eyebrow}
            </p>
            <Title id="delo-h" value={w.title} />
          </div>
          <p className="lead">{w.intro}</p>
        </header>
        <ul className="tiles">
          {w.tiles.map((tile, i) => (
            <li key={tile.caption} className={`tile tile--${i + 1}`}>
              <Image src={PHOTOS[i] ?? avla} alt={tile.alt} sizes="(max-width: 700px) 90vw, 400px" />
              <span className="tile__cap">{tile.caption}</span>
            </li>
          ))}
        </ul>
        <p className="credit">{w.credit}</p>
      </div>
    </section>
  );
}
