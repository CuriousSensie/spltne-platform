import { defineContent, section } from "@spletne/content";
import { coreDefaults, coreShape } from "./content/core";
import { formDefaults, formShape } from "./content/form";
import { homeDefaults, homeShape } from "./content/home";
import { legalDefaults, legalShape } from "./content/legal";
import { pagesDefaults, pagesShape } from "./content/pages";
import { servicesDefaults, servicesShape } from "./content/services";

/**
 * Every visible string on this site lives under src/content/ and is assembled here,
 * so the partner can edit it in the admin. No string literals in JSX (checked by `spletne lint`).
 */
export const content = defineContent(
  section("Website", { ...coreShape, ...homeShape, ...servicesShape, ...pagesShape, ...formShape, ...legalShape }),
  { ...coreDefaults, ...homeDefaults, ...servicesDefaults, ...pagesDefaults, ...formDefaults, ...legalDefaults },
);
