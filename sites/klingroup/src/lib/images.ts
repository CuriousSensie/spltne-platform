import glassCorner from "@/assets/glass-corner.jpg";
import glassEntrance from "@/assets/glass-entrance.jpg";
import glassFacade from "@/assets/glass-facade.jpg";
import lobby from "@/assets/lobby.jpg";
import office from "@/assets/office.jpg";
import parquetLight from "@/assets/parquet-light.jpg";
import schoolHall from "@/assets/school-hall.jpg";
import stairGlass from "@/assets/stair-glass.jpg";
import stairSkylight from "@/assets/stair-skylight.jpg";
import textile from "@/assets/textile.jpg";

/** Stock photos (Unsplash License, see docs/image-credits.md). Alt text lives in content `media`. */
export const IMG = {
  stairSkylight,
  stairGlass,
  schoolHall,
  parquetLight,
  glassFacade,
  glassCorner,
  glassEntrance,
  lobby,
  office,
  textile,
} as const;

export type ImgKey = keyof typeof IMG;
