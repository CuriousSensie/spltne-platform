import type { TitleValue } from "@/lib/types";

/** Heading text with an optional highlighted word. Renders inline, wrap it in the heading element yourself. */
export function Title({ value }: { value: TitleValue }) {
  return (
    <>
      {value.before}
      {value.em ? <em>{value.em}</em> : null}
      {value.after}
    </>
  );
}
