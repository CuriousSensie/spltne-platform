import type { Content } from "@/lib/types";
import { rv } from "@/lib/reveal";

/** Four honest facts, static text (no counters). A cell with an empty value is dropped. */
export function ProofStrip({ proof }: { proof: Content["proof"] }) {
  const items = proof.items.filter((item) => item.value.trim() !== "");
  if (items.length === 0) return null;
  return (
    <section className="proof">
      <div className="wrap">
        <ul className="proof__list">
          {items.map((item, i) => (
            <li key={item.value + item.label} className="proof__cell" {...rv(i)}>
              <span className="proof__value">{item.value}</span>
              <span className="proof__label">{item.label}</span>
            </li>
          ))}
        </ul>
        <p className="proof__note">{proof.note}</p>
      </div>
    </section>
  );
}
