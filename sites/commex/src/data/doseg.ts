import type { ImgKey } from "@/lib/images";

/** One gauge step: the marker height in metres and the plate shown inside the step (content `doseg.plates[content]`). */
export interface DosegStep {
  h: number;
  plate?: { image: ImgKey; content: number; ratio: string };
}

/** Order matches `doseg.steps` in content: 0, 5, 12, 15, 40 m and the roof (marker stays at 40 m). */
export const DOSEG_STEPS: DosegStep[] = [
  { h: 0 },
  { h: 5 },
  { h: 12, plate: { image: "teleskop", content: 2, ratio: "579 / 312" } },
  { h: 15, plate: { image: "kosara", content: 1, ratio: "960 / 346" } },
  { h: 40, plate: { image: "prejPotem", content: 0, ratio: "604 / 556" } },
  { h: 40, plate: { image: "streha", content: 3, ratio: "3 / 2" } },
];

/** Heights drawn on the hero ruler teaser. */
export const RULER_TICKS = [0, 5, 12, 15, 40] as const;
export const MAX_HEIGHT = 40;

/** Gauge geometry (SVG user units): 14 units per metre, 0 m at y = 600. */
export const GAUGE = { unitsPerMetre: 14, groundY: 600, rulerX: 196 } as const;
export const gaugeY = (metres: number): number => GAUGE.groundY - metres * GAUGE.unitsPerMetre;
