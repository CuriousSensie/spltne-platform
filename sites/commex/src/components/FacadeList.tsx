import type { Content } from "@/lib/types";

/** Selected window, blind and façade jobs: three columns from 900 px. */
export function FacadeList({ facade }: { facade: Content["reference"]["facade"] }) {
  if (!facade.items.length) return null;
  return (
    <div className="facade">
      <h3 className="h3">{facade.title}</h3>
      <ul className="facade__list" role="list">
        {facade.items.map((name, i) => (
          <li key={`${name}-${i}`}>{name}</li>
        ))}
      </ul>
      {facade.more ? <p className="facade__more">{facade.more}</p> : null}
    </div>
  );
}
