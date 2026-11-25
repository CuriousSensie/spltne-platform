import type { StaticImageData } from "next/image";
import apartment from "@/assets/apartment.jpg";
import broom from "@/assets/client-mp2.jpg";
import calmRoom from "@/assets/calm-room.jpg";
import glassOffice from "@/assets/glass-office.jpg";
import homeLight from "@/assets/home-light.jpg";
import kitchen from "@/assets/kitchen.jpg";
import mop from "@/assets/client-mp3.jpg";
import officeHall from "@/assets/office-hall.jpg";
import vacuum from "@/assets/client-mp1.jpg";
import type { PhotoKey } from "./site";

export const PHOTOS: Record<PhotoKey, StaticImageData> = {
  apartment,
  broom,
  calmRoom,
  glassOffice,
  homeLight,
  kitchen,
  mop,
  officeHall,
  vacuum,
};

/** Per-photo focal point so crops keep the subject at every breakpoint. */
export const FOCUS: Record<PhotoKey, string> = {
  apartment: "60% 55%",
  broom: "62% 60%",
  calmRoom: "45% 50%",
  glassOffice: "55% 60%",
  homeLight: "55% 55%",
  kitchen: "40% 60%",
  mop: "62% 55%",
  officeHall: "50% 60%",
  vacuum: "40% 55%",
};
