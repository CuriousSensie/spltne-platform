import type { MapPinData } from "@/components/ReferenceMap";
import { SLOVENIA } from "@/data/slovenia";
import type { Reference } from "@/data/references";

/** One map pin per place that has references and known coordinates. */
export function placePins(references: readonly Reference[]): MapPinData[] {
  const places = [...new Set(references.flatMap((r) => (r.place ? [r.place] : [])))];
  return places
    .filter((p) => SLOVENIA.pins[p])
    .map((p) => {
      const here = references.filter((r) => r.place === p);
      return { name: p, count: here.length, names: here.map((r) => r.name) };
    });
}
