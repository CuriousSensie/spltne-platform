import Image from "next/image";
import erpoLogo from "@/assets/erpo-BARVNI-1.png";
import iskraLogo from "@/assets/iskraemeco-BARVNI.png";
import kibubaLogo from "@/assets/kibuba-BARVNI.png";
import alpetourLogo from "@/assets/alpetour-BARVNI.png";
import vandenLogo from "@/assets/vanden-BARVNI.png";
import domsistemiLogo from "@/assets/domsistemi-BARVNI.png";
import type { SiteContent } from "@/content";

export function Evidence({ references }: { references: SiteContent["references"] }) {
  const quote = references.skofja;
  const hasQuote = quote.text.trim() && quote.name.trim();
  const marks = [
    { key: "erpo", image: erpoLogo, alt: references.erpoLogo },
    { key: "iskraemeco", image: iskraLogo, alt: references.iskraLogo },
    { key: "kibuba", image: kibubaLogo, alt: references.kibubaLogo },
    { key: "alpetour", image: alpetourLogo, alt: references.alpetourLogo },
    { key: "vanden", image: vandenLogo, alt: references.vandenLogo },
    { key: "domsistemi", image: domsistemiLogo, alt: references.domsistemiLogo },
  ].filter(({ alt }) => alt.trim());

  if (!hasQuote && !marks.length) return null;

  return (
    <section className="evidence" data-section="references" aria-labelledby="evidence-title">
      <div className="wrap">
        <h2 id="evidence-title">{references.title}</h2>
        <div className="reference-ledger">
          {hasQuote && (
            <figure className="evidence-feature">
              <blockquote><p>{quote.text}</p></blockquote>
              <figcaption>{quote.name}</figcaption>
            </figure>
          )}
          {marks.length > 0 && (
            <div className="reference-strip">
              <h3>{references.namesLabel}</h3>
              <ul>
                {marks.map(({ key, image, alt }) => (
                  <li key={key} className={`reference-mark reference-mark--${key}`}><Image src={image} alt={alt} sizes="132px" loading="eager" /></li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <p className="source-label evidence-source">{references.source}</p>
      </div>
    </section>
  );
}
