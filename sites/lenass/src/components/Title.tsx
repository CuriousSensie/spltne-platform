import type { ElementType } from "react";
import type { TitleValue } from "@/lib/types";

/** Heading from a content `title()` value; `em` is rendered only when present (colour + underline, no italic). */
export function Title({ value, as: Tag = "h2", id }: { value: TitleValue; as?: ElementType; id?: string }) {
  return (
    <Tag id={id}>
      {value.before}
      {value.em ? <em>{value.em}</em> : null}
      {value.after}
    </Tag>
  );
}
