import { z } from "zod";

/** Every editable string carries a label so the admin can render a form. */
export const text = (label: string, opts: { multiline?: boolean; max?: number } = {}) =>
  z
    .string()
    .max(opts.max ?? (opts.multiline ? 2000 : 300))
    .meta({ label, kind: opts.multiline ? "textarea" : "text" });

/** Heading with an optional italic part, same shape as spletne's `home.ts`. */
export const title = (label: string) =>
  z
    .object({
      before: z.string().max(200),
      em: z.string().max(200).optional(),
      after: z.string().max(200).optional(),
    })
    .meta({ label, kind: "title" });

/** Image slot: URL (private storage or gated asset) plus alt text. */
export const image = (label: string) =>
  z
    .object({
      src: z.string().max(500),
      alt: z.string().max(300),
    })
    .meta({ label, kind: "image" });

export const list = <T extends z.ZodType>(label: string, item: T, max = 30) =>
  z.array(item).max(max).meta({ label, kind: "list" });

export const section = <T extends z.ZodRawShape>(label: string, shape: T) =>
  z.object(shape).meta({ label, kind: "section" });
