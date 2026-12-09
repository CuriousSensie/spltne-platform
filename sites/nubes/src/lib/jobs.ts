import type { StaticImageData } from "next/image";
import carpetAfter from "@/assets/jobs/carpet-after.jpg";
import carpetBefore from "@/assets/jobs/carpet-before.jpg";
import chairAfter from "@/assets/jobs/chair-after.jpg";
import chairBefore from "@/assets/jobs/chair-before.jpg";
import greyAfter from "@/assets/jobs/grey-after.jpg";
import greyBefore from "@/assets/jobs/grey-before.jpg";
import pinkAfter from "@/assets/jobs/pink-after.jpg";
import pinkBefore from "@/assets/jobs/pink-before.jpg";
import rearAfter from "@/assets/jobs/rear-after.jpg";
import rearBefore from "@/assets/jobs/rear-before.jpg";
import redAfter from "@/assets/jobs/red-after.jpg";
import redBefore from "@/assets/jobs/red-before.jpg";

export interface JobImages { before: StaticImageData; after: StaticImageData }

/**
 * The company's own before/after photos, cropped out of its PREJ / POTEM collages (labels cropped away, colours
 * untouched). Same order as `hero.jobs` in content.ts.
 */
export const JOB_IMAGES: JobImages[] = [
  { before: greyBefore, after: greyAfter },
  { before: pinkBefore, after: pinkAfter },
  { before: redBefore, after: redAfter },
  { before: chairBefore, after: chairAfter },
  { before: carpetBefore, after: carpetAfter },
  { before: rearBefore, after: rearAfter },
];
