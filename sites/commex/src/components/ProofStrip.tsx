import type { CSSProperties } from "react";
import Image from "next/image";
import { IMG } from "@/lib/images";
import type { Content } from "@/lib/types";

const BLUR = "blur" as const;

/** Four verified facts, no counters. The second cell carries the OZS plaque mark when present. */
export function ProofStrip({ proof }: { proof: Content["proof"] }) {
  return (
    <section className="s s--white proof">
      <ul className="container proof__grid" role="list">
        {proof.items.map((item, i) => (
          <li key={item.value} className="proof__cell rv" style={{ "--d": `${i * 60}ms` } as CSSProperties}>
            <span className="proof__value">{item.value}</span>
            <span className="proof__label">{item.label}</span>
            {i === 1 && IMG.ozs ? (
              <span className="proof__plaque">
                <Image src={IMG.ozs} alt={proof.plaqueAlt} width={120} height={49} sizes="120px" placeholder={BLUR} />
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
