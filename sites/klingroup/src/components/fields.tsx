"use client";

import type { ReactNode } from "react";

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  requiredText?: string;
  optionalText?: string;
  children: ReactNode;
}

/** Label + control + hint + error wiring. The control inside must use `describedBy(id)` for aria-describedby. */
export function Field({ id, label, hint, error, required, requiredText, optionalText, children }: FieldProps) {
  return (
    <div className="field" data-invalid={Boolean(error)}>
      <label htmlFor={id}>
        {label}
        {required ? <span className="visually-hidden"> ({requiredText})</span> : null}
        {required ? <span aria-hidden="true"> *</span> : optionalText ? <span className="field__hint"> ({optionalText})</span> : null}
      </label>
      {children}
      {hint ? (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field__error" id={`${id}-err`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface ChoiceProps {
  name: string;
  legend: string;
  options: readonly string[];
  value: string | undefined;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  requiredText?: string;
  id: string;
}

/** Radio group drawn as pills; native radios underneath so keyboard and screen readers just work. */
export function Choice({ name, legend, options, value, onChange, error, required, requiredText, id }: ChoiceProps) {
  return (
    <fieldset className="field choices-wrap" data-invalid={Boolean(error)} aria-describedby={error ? `${id}-err` : undefined} style={{ border: 0, padding: 0, margin: 0 }}>
      <legend>
        {legend}
        {required ? <span className="visually-hidden"> ({requiredText})</span> : null}
        {required ? <span aria-hidden="true"> *</span> : null}
      </legend>
      <div className="choices" style={{ marginTop: "0.5rem" }}>
        {options.map((o) => (
          <label key={o} className="choice">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} required={required} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {error ? (
        <p className="field__error" id={`${id}-err`}>
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
