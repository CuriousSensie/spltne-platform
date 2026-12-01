import type { ReactNode } from "react";
import { DimLine } from "@/components/DimLine";

interface Props {
  id?: string;
  eyebrow: string;
  dim?: string;
  title: ReactNode;
  lead?: string;
  dark?: boolean;
}

/** Eyebrow as dimension line, H2 left, lead right (stacked on small screens). */
export function SectionHead({ id, eyebrow, dim, title, lead, dark }: Props) {
  return (
    <header className="shead">
      <DimLine label={eyebrow} value={dim} dark={dark} />
      <div className="shead__body">
        <h2 id={id} className="h2 shead__title">
          {title}
        </h2>
        {lead ? <p className="lead shead__lead">{lead}</p> : null}
      </div>
    </header>
  );
}
