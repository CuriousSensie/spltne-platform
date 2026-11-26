import { Title } from "@/components/Title";
import type { Content } from "@/lib/types";

/** Native <details> disclosure: works without JavaScript and is keyboard/screen-reader friendly. */
export function Faq({ faq }: { faq: Content["faq"] }) {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container grid12">
        <div style={{ gridColumn: "1 / -1" }} className="faq-head">
          <p className="eyebrow rv">{faq.eyebrow}</p>
          <h2 id="faq-title" className="display t-h2 rv" style={{ marginTop: "1rem", marginBottom: "clamp(2rem, 4vw, 3.5rem)" }}>
            <Title value={faq.title} />
          </h2>
        </div>
        <div className="faq rv" style={{ gridColumn: "1 / -1" }}>
          {faq.items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p className="faq__a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
