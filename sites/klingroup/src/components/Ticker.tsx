/** Slow typographic ticker of client names. The text is duplicated for the loop; the copy is hidden from assistive tech. */
export function Ticker({ names, label }: { names: readonly string[]; label: string }) {
  return (
    <div className="ticker" role="group" aria-label={label}>
      <ul className="ticker__track">
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      <ul className="ticker__track" aria-hidden="true">
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  );
}
