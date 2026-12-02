/**
 * A hand-drawn squiggle (no letters) in ballpoint blue over a ruled signature line.
 * It is "written" by a paper-coloured cover that scales away from the left (transform only).
 */
export function Signature({ className }: { className?: string }) {
  return (
    <span className={`signature${className ? ` ${className}` : ""}`} aria-hidden="true">
      <svg viewBox="0 0 160 40" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 28c6-14 12-22 16-20 5 3-8 26-3 27 6 1 12-17 19-19 5-1 0 14 5 15 6 1 10-9 15-9 4 0 1 9 6 9 6 0 9-6 16-6 5 0 4 6 9 6 7 0 12-4 21-9" />
      </svg>
      <span className="signature__cover" />
    </span>
  );
}
