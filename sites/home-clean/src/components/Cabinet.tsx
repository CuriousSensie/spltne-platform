import Image from "next/image";
import cups from "@/assets/cups.webp";
import jars from "@/assets/jars.webp";
import pitcher from "@/assets/pitcher.webp";
import fruit from "@/assets/fruit.webp";
import type { Copy } from "@/content";

function Door({ side }: { side: "left" | "right" }) {
  return (
    <span className={"door " + side}>
      <span className="glass" />
      <span className="knob" />
    </span>
  );
}

/** Keep the summary stationary so the whole cupboard is operable, even mid-swing. */
export function Cabinet({ copy }: { copy: Copy["cupboard"] }) {
  return (
    <details className="kitchen">
      <summary>
        <span className="vignette" aria-hidden="true">
          <span className="cupboard">
            <span className="pantry">
              <Image src={cups} alt="" className="cups" sizes="160px" loading="eager" />
              <Image src={jars} alt="" className="jars" sizes="195px" loading="eager" />
            </span>
            <Door side="left" />
            <Door side="right" />
          </span>
          <span className="tea-towel" />
          <Image src={pitcher} alt="" className="pitcher" sizes="170px" loading="eager" />
          <Image src={fruit} alt="" className="fruit" sizes="208px" loading="eager" />
        </span>
        <span className="instruction">
          <span className="open-label">{copy.open}</span>
          <span className="close-label">{copy.close}</span>
          <svg viewBox="0 0 68 78" aria-hidden="true">
            <path d="M6 72C38 85 63 43 44 37C26 32 27 68 52 51C68 41 56 11 20 6m8 13L17 5 37 2" />
          </svg>
        </span>
        <span className="explanation">
          <span className="open-label">{copy.outside}</span>
          <span className="close-label">{copy.inside}</span>
        </span>
      </summary>
    </details>
  );
}
