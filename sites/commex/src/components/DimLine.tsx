interface Props {
  label?: string;
  value?: string;
  dark?: boolean;
}

/** Dimension-line motif: label, a hairline that draws itself, a red end tick and an optional value. Used for every section eyebrow. */
export function DimLine({ label, value, dark }: Props) {
  return (
    <div className={`dim${dark ? " dim--dark" : ""}`}>
      {label ? <span className="dim__label">{label}</span> : null}
      <span className="dim__line draw" aria-hidden="true" />
      <span className="dim__tick" aria-hidden="true" />
      {value ? <span className="dim__value">{value}</span> : null}
    </div>
  );
}
