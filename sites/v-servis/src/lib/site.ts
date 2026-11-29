/**
 * Structure that is not text: routes, slugs, which photo a service uses.
 * Item N here pairs with item N of `services.items` / `blog.articles` in the content.
 *
 * This preview has a single page plus the blog (the other pages were removed on purpose; the client can order
 * them later as an extra).
 */
export const ROUTES = {
  home: "/",
  blog: "/blog",
} as const;

export type PhotoKey =
  | "homeLight"
  | "glassOffice"
  | "officeHall"
  | "calmRoom"
  | "apartment"
  | "kitchen"
  | "mop"
  | "broom"
  | "vacuum";

export interface ServiceMeta {
  slug: string;
  photo: PhotoKey;
}

export const SERVICES: readonly ServiceMeta[] = [
  { slug: "redno-ciscenje", photo: "kitchen" },
  { slug: "temeljito-ciscenje", photo: "mop" },
  { slug: "generalno-ciscenje", photo: "homeLight" },
  { slug: "ciscenje-ob-selitvi", photo: "apartment" },
  { slug: "ciscenje-po-prenovi", photo: "calmRoom" },
  { slug: "ciscenje-poslovnih-prostorov", photo: "officeHall" },
  { slug: "globinsko-ciscenje", photo: "vacuum" },
  { slug: "ciscenje-oken", photo: "glassOffice" },
  { slug: "urejanje-okolice", photo: "broom" },
] as const;

export const ARTICLES: readonly { slug: string; photo: PhotoKey }[] = [
  { slug: "priprava-na-ciscenje-po-prenovi", photo: "calmRoom" },
  { slug: "ciscenje-ob-izselitvi-seznam", photo: "apartment" },
  { slug: "steklo-brez-lis", photo: "glassOffice" },
] as const;

export const articleHref = (slug: string): string => `${ROUTES.blog}/${slug}`;

/** The studio's own legal pages (spletne.com). The preview links to them; no legal text is written into a client site. */
export const LEGAL_URLS = {
  terms: "https://spletne.com/splosni-pogoji",
  privacy: "https://spletne.com/politika-zasebnosti",
} as const;
