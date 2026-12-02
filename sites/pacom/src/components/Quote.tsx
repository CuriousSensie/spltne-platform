import { rv } from "@/lib/reveal";

interface Props {
  text: string;
  author: string;
  variant?: "featured" | "ruled";
  index?: number;
}

/** A verbatim quote in Slovene quotation marks. The big mark on the featured one is a CSS graphic. */
export function Quote({ text, author, variant = "ruled", index = 0 }: Props) {
  return (
    <figure className={`quote quote--${variant}`} {...rv(index)}>
      <blockquote>
        <p>{`„${text}“`}</p>
      </blockquote>
      <figcaption>{author}</figcaption>
    </figure>
  );
}
