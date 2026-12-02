/** Anchor targets and navigation order. Not copy: the labels come from content (`nav.*`). */
export const NAV_SECTIONS = ["prostori", "tla", "doseg", "oprema", "reference", "podjetje", "kontakt"] as const;
export type NavSection = (typeof NAV_SECTIONS)[number];

/** Anchors are root-relative so the links also work from the 404 page. */
export const anchor = (id: string): string => `/#${id}`;

export const AREA_HREFS = [anchor("prostori"), anchor("tla"), anchor("doseg"), anchor("oprema")] as const;

export const HOME_HREF = anchor("vrh");
export const CONTACT_HREF = anchor("kontakt");
export const JOBS_HREF = anchor("zaposlitev");
