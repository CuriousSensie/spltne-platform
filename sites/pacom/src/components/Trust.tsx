import { LogoStrip } from "@/components/LogoStrip";
import { Quote } from "@/components/Quote";
import { Title } from "@/components/Title";
import { rv } from "@/lib/reveal";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

export function Trust({ trust }: { trust: Content["trust"] }) {
  const [featured, ...others] = trust.quotes;
  return (
    <section id={ANCHORS.trust} className="trust section" aria-labelledby="trust-title">
      <div className="wrap">
        <header className="trust__head" {...rv()}>
          <p className="eyebrow">{trust.eyebrow}</p>
          <h2 id="trust-title" className="h2">
            <Title value={trust.title} />
          </h2>
          <p className="lead">{trust.intro}</p>
        </header>
        <LogoStrip trust={trust} />
        {featured ? (
          <div className="trust__quotes">
            <Quote text={featured.text} author={featured.author} variant="featured" />
            {others.length > 0 ? (
              <div className="trust__others">
                {others.map((q, i) => (
                  <Quote key={q.author} text={q.text} author={q.author} index={i + 1} />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
        <p className="trust__member" {...rv()}>
          {trust.member}
        </p>
      </div>
    </section>
  );
}
