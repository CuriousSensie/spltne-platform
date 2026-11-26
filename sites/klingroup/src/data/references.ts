/**
 * The 22 named clients from https://www.klingroup.si/reference/ (checked 26 Nov 2026).
 * Names and street addresses are exactly as listed there. Nothing else was supplied by the client.
 *
 * `region` and `sector` are DERIVED by us from the place / name and are flagged for client confirmation
 * in HANDOFF.md. `place` is undefined where the live site gives no location (Vavukan, Engrotuš, Habit)
 * and `address` is undefined where it gives no street (Agencija za varovanje prometa).
 */
export type Region = "koroska" | "stajerska" | "drugje";
export type Sector = "javno" | "izobrazevanje" | "pisarne" | "industrija" | "trgovina";

export interface Reference {
  name: string;
  address?: string;
  place?: string;
  region?: Region;
  sector?: Sector;
}

const REGION_OF: Record<string, Region> = {
  "Slovenj Gradec": "koroska",
  "Ravne na Koroškem": "koroska",
  Prevalje: "koroska",
  Velenje: "stajerska",
  Maribor: "stajerska",
  Ruše: "stajerska",
  Celje: "stajerska",
  "Nova Gorica": "drugje",
  Ljubljana: "drugje",
};

function ref(name: string, address?: string, place?: string, sector?: Sector): Reference {
  return { name, address, place, region: place ? REGION_OF[place] : undefined, sector };
}

export const references: readonly Reference[] = [
  ref("Javno komunalno podjetje Slovenj Gradec", "Pameče 177", "Slovenj Gradec", "javno"),
  ref("VESTA DOM d.o.o.", "Kersnikova cesta 2", "Velenje"),
  ref("Sklad kmetijskih zemljišč Slovenj Gradec", "Meškova ulica 21", "Slovenj Gradec", "javno"),
  ref("Agencija za varovanje prometa Slovenj Gradec", undefined, "Slovenj Gradec", "javno"),
  ref("VLS Computers d.o.o.", "Efenkova cesta 61", "Velenje"),
  ref("GORES d.o.o.", "Prešernova cesta 8", "Velenje"),
  ref("Pisarne LENZE", "Prešernova cesta 8", "Velenje", "pisarne"),
  ref("Vizija računovodstvo Velenje", "Prešernova cesta 8", "Velenje", "pisarne"),
  ref("Kolektor CPG", "Industrijska cesta 2", "Nova Gorica"),
  ref("FM PROJEKT", "Tržaška cesta 39", "Maribor"),
  ref("EKSTERA d.o.o.", "Poljana 1 c", "Prevalje"),
  ref("Gimnazija in srednja šola Ruše", "Šolska ulica 16", "Ruše", "izobrazevanje"),
  ref("Tehnični šolski center Maribor", "Zolajeva ulica 12", "Maribor", "izobrazevanje"),
  ref("Vavukan d.o.o."),
  ref("ZAM SERVIS d.o.o.", "Tržaška cesta 134", "Ljubljana"),
  ref("TONEKO CNC PROIZVODNJA d.o.o.", "Stražišče 15b", "Ravne na Koroškem", "industrija"),
  ref("VOC CELJE d.d.", "Lava 42", "Celje"),
  ref("Javno komunalno podjetje LOG d.o.o.", "Dobja vas 187", "Ravne na Koroškem", "javno"),
  ref("Društvo računovodji Slovenj Gradec", "Francetova cesta 7", "Slovenj Gradec", "pisarne"),
  ref("A.L.P. Peca d.o.o.", "Prežihova ulica 17", "Ravne na Koroškem"),
  ref("Engrotuš d.o.o.", undefined, undefined, "trgovina"),
  ref("Habit"),
];

/** Places that have at least one reference, in order of first appearance. */
export const referencePlaces: readonly string[] = [
  ...new Set(references.flatMap((r) => (r.place ? [r.place] : []))),
];

export const referenceCount = references.length;
