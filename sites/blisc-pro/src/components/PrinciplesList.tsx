import type { Content } from "@/lib/types";

export function PrinciplesList({ items }: { items: Content["about"]["principles"] }) {
  return (
    <dl className="principles">
      {items.map((p) => (
        <div key={p.term} className="principles__row" data-reveal>
          <dt>{p.term}</dt>
          <dd>{p.text}</dd>
        </div>
      ))}
    </dl>
  );
}
