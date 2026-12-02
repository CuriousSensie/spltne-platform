import { defineContent, section } from "@spletne/content";
import { areasDefaults, areasShape } from "./content/areas";
import { coreDefaults, coreShape } from "./content/core";
import { dosegDefaults, dosegShape } from "./content/doseg";
import { heroDefaults, heroShape } from "./content/hero";
import { kontaktDefaults, kontaktShape } from "./content/kontakt";
import { opremaDefaults, opremaShape } from "./content/oprema";
import { podjetjeDefaults, podjetjeShape } from "./content/podjetje";
import { prostoriDefaults, prostoriShape } from "./content/prostori";
import { referenceDefaults, referenceShape } from "./content/reference";
import { tlaDefaults, tlaShape } from "./content/tla";
import { zaposlitevDefaults, zaposlitevShape } from "./content/zaposlitev";

/**
 * Every visible string on this site lives under src/content/ and is assembled here,
 * so the partner can edit it in the admin. No string literals in JSX (checked by `spletne lint`).
 */
export const content = defineContent(
  section("Website", {
    ...coreShape,
    ...heroShape,
    ...areasShape,
    ...prostoriShape,
    ...tlaShape,
    ...dosegShape,
    ...opremaShape,
    ...referenceShape,
    ...podjetjeShape,
    ...zaposlitevShape,
    ...kontaktShape,
  }),
  {
    ...coreDefaults,
    ...heroDefaults,
    ...areasDefaults,
    ...prostoriDefaults,
    ...tlaDefaults,
    ...dosegDefaults,
    ...opremaDefaults,
    ...referenceDefaults,
    ...podjetjeDefaults,
    ...zaposlitevDefaults,
    ...kontaktDefaults,
  },
);
