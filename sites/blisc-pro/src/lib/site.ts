import type { StaticImageData } from "next/image";

/** Section anchors. The ids are part of the URL, so they stay stable. */
export const ANCHORS = {
  top: "top",
  services: "storitve",
  spaces: "prostori",
  company: "podjetje",
  process: "sodelovanje",
  inquiry: "povprasevanje",
  faq: "vprasanja",
  contact: "kontakt",
} as const;

/** `/#id` works on the page itself (same-document scroll) and from the 404 page. */
export const anchor = (id: string): string => `/#${id}`;

export type ServiceKey = "business" | "residential" | "general" | "windows" | "floors" | "aftermath";

export interface ServiceMeta {
  key: ServiceKey;
  /** Optional real photo. When set, the sticky panel shows it instead of the vector art. Ships empty. */
  photo?: StaticImageData;
}

/** Order matches `content.services.items`. */
export const SERVICES: readonly ServiceMeta[] = [
  { key: "business" },
  { key: "residential" },
  { key: "general" },
  { key: "windows" },
  { key: "floors" },
  { key: "aftermath" },
];

export type InquiryKind = "business" | "home";
export const INQUIRY_KINDS: readonly InquiryKind[] = ["business", "home"];

/** Soft cap for the encoded length of the mailto: link (some mail clients and browsers truncate beyond it). */
export const MAILTO_MAX = 1800;
export const MESSAGE_MAX = 600;
