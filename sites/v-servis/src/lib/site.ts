/**
 * Structure that is not text: routes, slugs, which audience a service serves, related services.
 * Item N here pairs with item N of `services.items` / `blog.articles` in the content.
 */
export type Audience = "dom" | "podjetja";

export const ROUTES = {
  home: "/",
  about: "/o-nas",
  services: "/storitve",
  process: "/kako-poteka",
  blog: "/blog",
  contact: "/kontakt",
  terms: "/splosni-pogoji",
  privacy: "/zasebnost",
} as const;

export interface ServiceMeta {
  slug: string;
  audience: readonly Audience[];
  related: readonly number[];
  photo: PhotoKey;
}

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

export const SERVICES: readonly ServiceMeta[] = [
  { slug: "redno-ciscenje", audience: ["dom", "podjetja"], related: [1, 5, 7], photo: "kitchen" },
  { slug: "temeljito-ciscenje", audience: ["dom", "podjetja"], related: [0, 2, 6], photo: "mop" },
  { slug: "generalno-ciscenje", audience: ["dom", "podjetja"], related: [1, 3, 4], photo: "homeLight" },
  { slug: "ciscenje-ob-selitvi", audience: ["dom", "podjetja"], related: [2, 4, 7], photo: "apartment" },
  { slug: "ciscenje-po-prenovi", audience: ["dom", "podjetja"], related: [2, 3, 7], photo: "calmRoom" },
  { slug: "ciscenje-poslovnih-prostorov", audience: ["podjetja"], related: [0, 7, 8], photo: "officeHall" },
  { slug: "globinsko-ciscenje", audience: ["dom", "podjetja"], related: [1, 2, 5], photo: "vacuum" },
  { slug: "ciscenje-oken", audience: ["dom", "podjetja"], related: [5, 4, 8], photo: "glassOffice" },
  { slug: "urejanje-okolice", audience: ["podjetja"], related: [5, 7, 0], photo: "broom" },
] as const;

export const ARTICLES: readonly { slug: string; photo: PhotoKey }[] = [
  { slug: "priprava-na-ciscenje-po-prenovi", photo: "calmRoom" },
  { slug: "ciscenje-ob-izselitvi-seznam", photo: "apartment" },
  { slug: "steklo-brez-lis", photo: "glassOffice" },
] as const;

export const serviceHref = (slug: string): string => `${ROUTES.services}/${slug}`;
export const articleHref = (slug: string): string => `${ROUTES.blog}/${slug}`;
export const quoteHref = (params: { storitev?: string; kje?: Audience } = {}): string => {
  const q = new URLSearchParams();
  if (params.storitev) q.set("storitev", params.storitev);
  if (params.kje) q.set("kje", params.kje);
  const qs = q.toString();
  return `${ROUTES.contact}${qs ? `?${qs}` : ""}#povprasevanje`;
};
