interface Props {
  name: "phone" | "close" | "menu" | "tick" | "arrow";
  size?: number;
}

/** One single-stroke family on a 24px grid, 1.75px stroke, round caps. Decorative: always aria-hidden. */
export function Icon({ name, size = 20 }: Props) {
  const paths: Record<Props["name"], string> = {
    phone:
      "M6.6 3.5h2.7l1.4 3.9-1.8 1.3a11 11 0 0 0 5.4 5.4l1.3-1.8 3.9 1.4v2.7a2 2 0 0 1-2.2 2 15.5 15.5 0 0 1-13.5-13.5 2 2 0 0 1 2.8-1.4Z",
    close: "M6 6l12 12M18 6 6 18",
    menu: "M4 8h16M4 16h16",
    tick: "M5 12.5l4.5 4.5L19 7.5",
    arrow: "M5 12h14M13 6l6 6-6 6",
  };
  return (
    <svg
      className={`icon icon--${name}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  );
}
