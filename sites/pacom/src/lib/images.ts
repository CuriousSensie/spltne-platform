import type { StaticImageData } from "next/image";
import band from "@/assets/band-sponge.jpg";
import hero from "@/assets/hero-scrubber.jpg";
import logo from "@/assets/logo.png";
import refAcer from "@/assets/ref-acer.jpg";
import refBled from "@/assets/ref-diagnosticni-center-bled.jpg";
import refDsSmith from "@/assets/ref-ds-smith.jpg";
import refLon from "@/assets/ref-lon.jpg";
import refMalkom from "@/assets/ref-malkom.jpg";
import refSkerlj from "@/assets/ref-skerlj-odvetniska-pisarna.jpg";
import refZarja from "@/assets/ref-zarja-novo-mesto.jpg";
import business from "@/assets/svc-business.jpg";
import general from "@/assets/svc-general.jpg";
import home from "@/assets/svc-home.jpg";
import newbuild from "@/assets/svc-newbuild.jpg";
import regular from "@/assets/svc-regular.jpg";
import stairs from "@/assets/svc-stairs.jpg";
import team from "@/assets/team-detail.jpg";
import type { PhotoKey } from "@/lib/site";

/** Client photography, imported so it is bundled and hashed (never from public/). Alt text lives in content. */
export const PHOTOS: Record<PhotoKey, StaticImageData> = {
  hero,
  business,
  stairs,
  regular,
  general,
  home,
  newbuild,
  team,
  band,
};

/** Per-photo focal point (object-position). */
export const FOCUS: Record<PhotoKey, string> = {
  hero: "62% 55%",
  business: "70% 50%",
  stairs: "55% 55%",
  regular: "50% 50%",
  general: "45% 50%",
  home: "50% 40%",
  newbuild: "50% 50%",
  team: "50% 50%",
  band: "50% 50%",
};

export const LOGO = logo;

/** The seven client logos, same order as `trust.logos` in content. */
export const REFERENCE_LOGOS: readonly StaticImageData[] = [
  refAcer,
  refDsSmith,
  refLon,
  refMalkom,
  refBled,
  refSkerlj,
  refZarja,
];
