import type { TitleValue } from "@/lib/types";

/** Heading text with an optional emphasised part (not italic: violet with a lilac underline). Wrap it in the heading element yourself. */
export function Title({ value }: { value: TitleValue }) {
  return (
    <>
      {value.before}
      {value.em ? <em>{value.em}</em> : null}
      {value.after}
    </>
  );
}
