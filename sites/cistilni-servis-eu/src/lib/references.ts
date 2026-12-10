import type { StaticImageData } from "next/image";
import krka from "@/assets/ref/krka.png";
import petrol from "@/assets/ref/petrol.png";
import omv from "@/assets/ref/omv.png";
import spl from "@/assets/ref/spl.png";
import aktiva from "@/assets/ref/aktiva.png";
import skg from "@/assets/ref/skg.png";
import tevis from "@/assets/ref/tevis.png";
import kolezija from "@/assets/ref/kolezija.png";
import vrhovci from "@/assets/ref/vrhovci.png";
import dobrova from "@/assets/ref/dobrova.png";
import viskiVrtci from "@/assets/ref/viski-vrtci.png";
import ooz from "@/assets/ref/ooz.png";
import gantar from "@/assets/ref/gantar.png";
import meditrina from "@/assets/ref/meditrina.jpg";
import matica from "@/assets/ref/matica.jpg";
import mikron from "@/assets/ref/mikron.png";
import web4 from "@/assets/ref/4web.png";
import abraxas from "@/assets/ref/abraxas.png";
import anderwald from "@/assets/ref/anderwald.png";
import termin from "@/assets/ref/termin.png";
import glotta from "@/assets/ref/glotta.png";
import energa from "@/assets/ref/energa.png";

export type RefLogo = { src: StaticImageData; /** "dark": white-on-transparent artwork, shown on a pine tile. */ tone: "light" | "dark"; /** Very wide artwork: the tile spans two columns. */ wide?: boolean };

/** Logo files in the same order as `why.refs` in content.ts (names are the alt text). */
export const REFERENCE_LOGOS: RefLogo[] = [
  { src: krka, tone: "light" }, { src: petrol, tone: "light" }, { src: omv, tone: "light" }, { src: spl, tone: "light" },
  { src: aktiva, tone: "light" }, { src: skg, tone: "light" }, { src: tevis, tone: "light" }, { src: kolezija, tone: "light" },
  { src: vrhovci, tone: "light" }, { src: dobrova, tone: "light", wide: true }, { src: viskiVrtci, tone: "dark" }, { src: ooz, tone: "dark", wide: true },
  { src: gantar, tone: "light" }, { src: meditrina, tone: "light" }, { src: matica, tone: "light" }, { src: mikron, tone: "light" },
  { src: web4, tone: "light" }, { src: abraxas, tone: "light" }, { src: anderwald, tone: "light" }, { src: termin, tone: "light" },
  { src: glotta, tone: "light" }, { src: energa, tone: "light" },
];
