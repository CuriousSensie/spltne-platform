import type { Content } from "@/lib/types";
import { QuoteIcon } from "./Icons";
import { Title } from "./Title";

/** The company's three real testimonials, verbatim (spelling and emoji as the company shows them). */
export function Voices({ t }: { t: Content }) {
  const v = t.voices;
  return (
    <section className="section section--mist" data-section="voices" aria-labelledby="voices-h">
      <div className="wrap">
        <div className="head head--solo">
          <div>
            <p className="eyebrow">{v.eyebrow}</p>
            <Title id="voices-h" value={v.title} />
          </div>
        </div>
        <div className="quotes">
          {v.items.map((q, i) => (
            <figure key={q.name} className={i === 0 ? "quote quote--lead" : "quote"}>
              <QuoteIcon className="quote__mark" />
              <blockquote lang="sl"><p>{q.quote}</p></blockquote>
              <figcaption>{q.name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="quotes__note">{v.note}</p>
      </div>
    </section>
  );
}
