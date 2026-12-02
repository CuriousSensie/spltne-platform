import { Eyebrow } from "@/components/Eyebrow";
import { Title } from "@/components/Title";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

/** The typographic wall: "do you clean where I am?" in one glance. */
export function Spaces({ t }: { t: Content["spaces"] }) {
  return (
    <section id={ANCHORS.spaces} className="section section--paper2" data-surface="paper-2" aria-labelledby="spaces-title">
      <div className="container">
        <div className="head head--wide">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="spaces-title" className="h2" data-reveal>
            <Title t={t.title} />
          </h2>
        </div>
        <ul className="wall" data-reveal>
          {t.words.map((w) => (
            <li key={w} className="wall__item">
              <span className="wall__word">{w}</span>
            </li>
          ))}
        </ul>
        <p className="wall__note" data-reveal>
          {t.note}
        </p>
      </div>
    </section>
  );
}
