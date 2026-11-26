/** Route table: one place for every internal href. */
export const ROUTES = {
  home: "/",
  services: "/storitve",
  daily: "/dnevno-ciscenje",
  general: "/generalna-ciscenja",
  references: "/reference",
  about: "/o-nas",
  careers: "/zaposlitev",
  contact: "/kontakt",
  terms: "/splosni-pogoji",
  privacy: "/zasebnost",
} as const;

export type Audience = "stanovanjska" | "pisarne" | "sola" | "industrija" | "trgovina" | "drugo";

/** Anchors on the two service pages (ids are part of the URL, so they stay stable). */
export const SERVICE_ANCHORS = {
  residential: `${ROUTES.daily}#stanovanjske-stavbe`,
  business: `${ROUTES.daily}#poslovni-prostori`,
  windows: `${ROUTES.general}#okna-in-zaluzije`,
  textiles: `${ROUTES.general}#talne-obloge-in-oblazinjeno-pohistvo`,
  floors: `${ROUTES.general}#vzdrzevanje-talnih-oblog`,
} as const;
