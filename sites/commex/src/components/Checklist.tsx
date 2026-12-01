import type { Content } from "@/lib/types";

/** Numbered general-cleaning checklist: two columns from 900 px, hairlines between items. */
export function Checklist({ general }: { general: Content["prostori"]["general"] }) {
  return (
    <div className="general">
      <div className="general__intro">
        <h3 className="h3">{general.title}</h3>
        <p className="general__lead">{general.lead}</p>
      </div>
      <ol className="checklist" role="list">
        {general.items.map((item, i) => (
          <li key={item} className="checklist__item">
            <span className="checklist__n">{String(i + 1).padStart(2, "0")}</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
