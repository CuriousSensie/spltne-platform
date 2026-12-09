import type { content } from "@/content";

export type Content = typeof content.defaults;
export type TitleValue = { before: string; em?: string | undefined; after?: string | undefined };
