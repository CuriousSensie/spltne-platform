import Image from "next/image";
import type { StaticImageData } from "next/image";
import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import faucetBefore from "@/assets/jobs/faucet-before.jpg";
import faucetAfter from "@/assets/jobs/faucet-after.jpg";
import rackBefore from "@/assets/jobs/rack-before.jpg";
import rackAfter from "@/assets/jobs/rack-after.jpg";
import bowlBefore from "@/assets/jobs/bowl-before.jpg";
import bowlAfter from "@/assets/jobs/bowl-after.jpg";
import { Wave } from "./Icons";
import { Title } from "./Title";

/** Same order as `proof.pairs` in content: faucet, oven rack, toilet. Real photos from the company's own posts, only cropped. */
const FILES: { before: StaticImageData; after: StaticImageData }[] = [
  { before: faucetBefore, after: faucetAfter },
  { before: rackBefore, after: rackAfter },
  { before: bowlBefore, after: bowlAfter },
];

interface PairProps {
  pair: Content["proof"]["pairs"][number];
  files: { before: StaticImageData; after: StaticImageData } | undefined;
  before: string;
  after: string;
  main?: boolean;
}

function PairFigure({ pair, files, before, after, main }: PairProps) {
  if (!files) return null;
  return (
    <figure className={`pair${main ? " pair--main" : ""}`}>
      <div className="pair__frames">
        <div className="house-frame">
          <div className="house-frame__in">
            <Image src={files.before} alt={pair.beforeAlt} sizes="(min-width: 960px) 300px, 45vw" />
            <span className="house-frame__tag">{before}</span>
          </div>
        </div>
        <div className="house-frame house-frame--after">
          <div className="house-frame__in">
            <Image src={files.after} alt={pair.afterAlt} sizes="(min-width: 960px) 300px, 45vw" />
            <span className="house-frame__tag">{after}</span>
          </div>
        </div>
      </div>
      <figcaption>
        <strong>{pair.name}</strong>
        <span>{pair.caption}</span>
      </figcaption>
    </figure>
  );
}

/** Proof: the real before/after pairs in house-shaped frames (the logo's gable), plus one client line about the result. */
export function Proof({ t }: { t: Content }) {
  const p = t.proof;
  return (
    <section className="section section--linen" id={ANCHORS.proof} data-section="proof" aria-labelledby="proof-h">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">{p.eyebrow}</p>
            <Title id="proof-h" value={p.title} />
          </div>
          <p className="lead">{p.intro}</p>
        </div>

        <div className="proof">
          <div className="proof__lead">
            {p.pairs.slice(0, 1).map((pair, i) => (
              <PairFigure key={pair.name} pair={pair} files={FILES[i]} before={p.beforeLabel} after={p.afterLabel} main />
            ))}
            <blockquote className="proofquote">
              <Wave className="proofquote__wave" />
              <p>{p.quote.text}</p>
              <footer>{p.quote.by}, {p.quote.when}</footer>
            </blockquote>
          </div>
          <div className="proof__side">
            {p.pairs.slice(1).map((pair, i) => (
              <PairFigure key={pair.name} pair={pair} files={FILES[i + 1]} before={p.beforeLabel} after={p.afterLabel} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
