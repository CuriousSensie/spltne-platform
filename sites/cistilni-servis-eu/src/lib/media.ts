import type { StaticImageData } from "next/image";
import garage from "@/assets/photo/garage.jpg";
import shopfront from "@/assets/photo/shopfront.jpg";
import floorsGlass from "@/assets/photo/floors-glass.jpg";
import liftFacade from "@/assets/photo/lift-facade.jpg";

/** One real photo per level of the lift component, bottom to top (same order as `lift.stops`). */
export const STOP_PHOTOS: StaticImageData[] = [garage, shopfront, floorsGlass, liftFacade];
