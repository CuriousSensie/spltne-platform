import type { Content } from "@/lib/types";

/** Current clients as a typographic list in two columns with hairlines. Names are text only (third-party marks). */
export function RefCurrent({ current }: { current: Content["reference"]["current"] }) {
  if (!current.items.length) return null;
  return (
    <div className="refcur">
      <h3 className="h3 refcur__title">{current.title}</h3>
      <ul className="refcur__list" role="list">
        {current.items.map((name, i) => (
          <li key={`${name}-${i}`}>{name}</li>
        ))}
      </ul>
    </div>
  );
}
