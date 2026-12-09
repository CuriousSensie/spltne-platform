import type { StaticImageData } from "next/image";
import hallAisleAfter from "@/assets/pp-hala-hodnik-po.jpg";
import hallAisleBefore from "@/assets/pp-hala-hodnik-pred.jpg";
import hallMarksAfter from "@/assets/pp-hala-oznake-po.jpg";
import hallMarksBefore from "@/assets/pp-hala-oznake-pred.jpg";
import benchAfter from "@/assets/pp-industrija-pult-po.jpg";
import benchBefore from "@/assets/pp-industrija-pult-pred.jpg";
import parquetAfter from "@/assets/pp-parket-hodnik-po.jpg";
import parquetBefore from "@/assets/pp-parket-hodnik-pred.jpg";
import bedAfter from "@/assets/pp-tlakovci-gredica-po.jpg";
import bedBefore from "@/assets/pp-tlakovci-gredica-pred.jpg";
import slabsAfter from "@/assets/pp-tlakovci-plosce-po.jpg";
import slabsBefore from "@/assets/pp-tlakovci-plosce-pred.jpg";
import kindergartenAfter from "@/assets/pp-vrtec-hodnik-po.jpg";
import kindergartenBefore from "@/assets/pp-vrtec-hodnik-pred.jpg";

export interface Pair {
  before: StaticImageData;
  after: StaticImageData;
}

/**
 * Real before/after pairs from the company's own gallery (composites split in two, untouched), in the order of
 * `content.explorer.stops[n].pairs`. Index = stop. Stops 0 and 1 (roof, facade) have no real photos and use drawings.
 */
export const PAIRS_BY_STOP: Pair[][] = [
  [],
  [],
  [
    { before: kindergartenBefore, after: kindergartenAfter },
    { before: parquetBefore, after: parquetAfter },
  ],
  [
    { before: hallAisleBefore, after: hallAisleAfter },
    { before: hallMarksBefore, after: hallMarksAfter },
    { before: benchBefore, after: benchAfter },
  ],
  [
    { before: bedBefore, after: bedAfter },
    { before: slabsBefore, after: slabsAfter },
  ],
];
