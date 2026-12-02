import { defineContent, section } from "@spletne/content";
import { coreDefaults, coreShape } from "./content/core";
import { pageDefaults, pageShape } from "./content/page";

/**
 * Every visible string on this site lives under src/content/ and is assembled here,
 * so the partner can edit it in the admin. No string literals in JSX (checked by `spletne lint`).
 */
export const content = defineContent(
  section("Website", { ...coreShape, ...pageShape }),
  { ...coreDefaults, ...pageDefaults },
);
