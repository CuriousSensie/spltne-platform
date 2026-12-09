import type { Content } from "@/lib/types";
import { ArcMark, QuoteIcon } from "./Icons";
import { Title } from "./Title";

/** Why us (3 points), the three real quotes verbatim, and the client names the company shows. */
export function Trust({ t }: { t: Content }) {
  const r = t.trust;
  return (
    <section className="trust" data-section="zaupanje" aria-labelledby="zaupanje-h">
      <div className="wrap">
        <header className="trust__head">
          <div>
            <p className="eyebrow">
              <ArcMark />
              {r.eyebrow}
            </p>
            <Title id="zaupanje-h" value={r.title} />
          </div>
          <ul className="points">
            {r.points.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </header>

        <p className="label">{r.quotesLabel}</p>
        <ul className="quotes">
          {r.quotes.map((q) => (
            <li key={q.name}>
              <figure className="quote">
                <QuoteIcon />
                <blockquote>{q.text}</blockquote>
                <figcaption>
                  <strong>{q.name}</strong>
                  <span>{q.org}</span>
                  <span className="quote__year">{q.year}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="clients">
          <p className="label">{r.clientsLabel}</p>
          <ul>
            {r.clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
