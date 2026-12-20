import Image from "next/image";
import glass from "@/assets/glazing.webp";
import type { SiteContent } from "@/content";

type Business = SiteContent["business"];
type Interior = SiteContent["interior"];
type References = SiteContent["references"];

export function BusinessCleaning({ business, erpo }: { business: Business; erpo: References["erpo"] }) {
  const work = Object.entries(business.work).filter(([, row]) => row.name && row.scope);
  const hasErpo = erpo.text.trim() && erpo.name.trim();

  return (
    <section className="business" data-section="business" aria-labelledby="business-title">
      <div className="wrap business-grid">
        <div className="business-side">
          <div className="business-intro">
            <h2 id="business-title">{business.title}</h2>
            <p>{business.intro}</p>
          </div>
          {hasErpo && (
            <figure className="business-quote">
              <blockquote><p>{erpo.text}</p></blockquote>
              <figcaption>{erpo.name}</figcaption>
            </figure>
          )}
        </div>
        {work.length > 0 && (
          <div className="business-scope">
            <h3>{business.scopeLabel}</h3>
            <dl>
              {work.map(([key, row]) => (
                <div className="scope-row" key={key}>
                  <dt>{row.name}</dt>
                  <dd>{row.scope}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}

export function InteriorServices({ interior, medvode }: { interior: Interior; medvode: References["medvode"] }) {
  const extras = [
    { key: "move", copy: interior.move },
    { key: "home", copy: interior.home },
  ].filter(({ copy }) => copy.title && copy.body);
  const hasMedvode = medvode.text.trim() && medvode.name.trim();

  return (
    <section className="interior" data-section="interior" aria-labelledby="interior-title">
      <div className="wrap">
        <div className="glazing-intro">
          <h2 id="interior-title">{interior.glass.title}</h2>
          <p>{interior.glass.body}</p>
        </div>
        <div className="glazing">
          <figure className="glazing-photo">
            <div className="glazing-art">
              <Image src={glass} alt={interior.glassAlt} sizes="(max-width: 820px) 92vw, 54vw" />
              <p className="glazing-mark glazing-mark--frame">{interior.frameLabel}</p>
              <p className="glazing-mark glazing-mark--residue">{interior.residueLabel}</p>
            </div>
            <figcaption>{interior.glassCaption}</figcaption>
          </figure>
          <div className="glazing-side">
            {interior.afterBuilding && (
              <div className="glazing-scope">
                <h3>{interior.residueLabel}</h3>
                <p>{interior.afterBuilding}</p>
              </div>
            )}
            {hasMedvode && (
              <figure className="glazing-quote">
                {medvode.context && <p className="glazing-context">{medvode.context}</p>}
                <blockquote><p>{medvode.text}</p></blockquote>
                <figcaption>{medvode.name}</figcaption>
              </figure>
            )}
          </div>
        </div>
        {extras.length > 0 && (
          <div className="interior-extras">
            <h3>{interior.otherTitle}</h3>
            <dl>
              {extras.map(({ key, copy }) => (
                <div key={key}>
                  <dt>{copy.title}</dt>
                  <dd>{copy.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
