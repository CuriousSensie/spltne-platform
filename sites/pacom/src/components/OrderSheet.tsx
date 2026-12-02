import type { CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import { Signature } from "@/components/Signature";
import { Stamp } from "@/components/Stamp";
import type { Content } from "@/lib/types";

export interface SheetLine {
  key: string;
  label: string;
  value: string;
}

interface Props {
  sheet: Content["inquiry"]["sheet"];
  lines: ReadonlyArray<SheetLine>;
  ready: boolean;
  variant: "side" | "compact";
}

/**
 * The work order the visitor fills in. Each line "writes" itself (opacity and 6px translate, 160ms) with a
 * ballpoint tick; when premises, kind and name or phone are set, the signature draws and the stamp lands.
 * Purely presentational: the live announcement lives in WorkOrderBuilder.
 */
export function OrderSheet({ sheet, lines, ready, variant }: Props) {
  const body = (
    <div className={`sheet osheet__paper${variant === "side" ? " sheet--perf" : ""}`}>
      <p className="osheet__title">{sheet.title}</p>
      <ul className="osheet__lines">
        {lines.map((line, i) => {
          const filled = line.value !== "";
          return (
            <li key={line.key} className="osheet__line" data-filled={filled} style={{ ["--n" as string]: i } as CSSProperties}>
              <span className="osheet__label">{line.label}</span>
              {/* key = value, so a changed value mounts a fresh node and replays the "written" animation */}
              <span key={line.value} className="osheet__value">
                {filled ? line.value : sheet.empty}
              </span>
              <span className="osheet__tick" aria-hidden="true">
                <Icon name="tick" size={14} />
              </span>
            </li>
          );
        })}
      </ul>
      <div className="osheet__sign" data-ready={ready}>
        <Signature className="osheet__scribble" />
        <span className="osheet__rule" />
        <span className="osheet__signlabel">{sheet.sign}</span>
        <Stamp className="osheet__stamp">{sheet.stamp}</Stamp>
      </div>
    </div>
  );
  if (variant === "compact") {
    return (
      <div className="osheet osheet--compact" data-ready={ready}>
        {body}
      </div>
    );
  }
  return (
    <div className="osheet osheet--side sheet-stack" data-ready={ready} aria-hidden="true">
      {body}
    </div>
  );
}
