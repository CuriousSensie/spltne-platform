/** Non-text constants: anchors, identifiers, photo keys, event names. Nothing here is shown to visitors. */

export const ANCHORS = {
  top: "top",
  main: "main",
  services: "storitve",
  method: "nacin-dela",
  trust: "zaupanje",
  team: "ekipa",
  faq: "vprasanja",
  inquiry: "povprasevanje",
  nextSteps: "naslednji-koraki",
} as const;

/** Custom event the service rows fire and the work-order builder listens for. */
export const PRESELECT_EVENT = "pacom:preselect";

export type SpaceId = "business" | "home" | "stairs" | "newbuild";
export type KindId = "regular" | "general" | "unsure";
export type FreqId = "daily" | "multi" | "weekly" | "monthly" | "agree";

/** Option ids, in the same order as the labels in content (`inquiry.space`, `.kind`, `.freq`). */
export const SPACE_IDS: readonly SpaceId[] = ["business", "home", "stairs", "newbuild"];
export const KIND_IDS: readonly KindId[] = ["regular", "general", "unsure"];
export const FREQ_IDS: readonly FreqId[] = ["daily", "multi", "weekly", "monthly", "agree"];

export interface PreselectDetail {
  space?: SpaceId;
  kind?: KindId;
}

/** What a service row sets in the builder, same order as `services.items`. */
export const SERVICE_PRESELECT: readonly PreselectDetail[] = [
  { space: "business" },
  { space: "stairs" },
  { kind: "regular" },
  { kind: "general" },
  { space: "home" },
  { space: "newbuild" },
];

export type PhotoKey =
  | "hero"
  | "business"
  | "stairs"
  | "regular"
  | "general"
  | "home"
  | "newbuild"
  | "team"
  | "band";

/** Photos shown in the service ledger, same order as `services.items`. */
export const SERVICE_PHOTOS: readonly PhotoKey[] = ["business", "stairs", "regular", "general", "home", "newbuild"];

/** Max number of characters of the free-text note that may go into the mailto: body. */
export const MAILTO_MAX_LENGTH = 1800;
