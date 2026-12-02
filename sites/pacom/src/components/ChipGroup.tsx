import type { RefObject } from "react";

interface Option {
  id: string;
  label: string;
}

interface Props {
  name: string;
  legend: string;
  options: ReadonlyArray<Option>;
  value: string | null;
  onChange: (id: string) => void;
  legendRef?: RefObject<HTMLLegendElement | null>;
  error?: string;
  describedBy?: string;
}

/** A fieldset of real radio inputs that look like chips. The input is visually hidden but keeps its focus ring on the chip. */
export function ChipGroup({ name, legend, options, value, onChange, legendRef, error, describedBy }: Props) {
  return (
    <fieldset className="fs" aria-describedby={error ? describedBy : undefined}>
      <legend ref={legendRef} tabIndex={-1}>
        {legend}
      </legend>
      <div className="chips">
        {options.map((o) => (
          <label key={o.id} className="chip-radio">
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      {error ? (
        <p id={describedBy} className="err" role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
