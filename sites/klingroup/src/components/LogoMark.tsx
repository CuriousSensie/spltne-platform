/**
 * Klingroup "LK" monogram, redrawn as vector from the 200x157 JPG on the live site.
 * Replace with the client's own vector file when supplied (see HANDOFF.md).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="120 100 405 460" fill="none" stroke="currentColor" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M140 120V540H370" />
      <path d="M485 120L290 322L505 540" />
    </svg>
  );
}
