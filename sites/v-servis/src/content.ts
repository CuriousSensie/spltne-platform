import { defineContent, section } from "@spletne/content";
import { blogDefaults, blogShape } from "./content/blog";
import { coreDefaults, coreShape } from "./content/core";
import { formDefaults, formShape } from "./content/form";
import { legalDefaults, legalShape } from "./content/legal";
import { servicesDefaults, servicesShape } from "./content/services";

/**
 * Every visible string on this site lives under src/content/ and is assembled here,
 * so the partner can edit it in the admin. No string literals in JSX (checked by `spletne lint`).
 */
export const content = defineContent(
  section("Website", { ...coreShape, ...servicesShape, ...formShape, ...blogShape, ...legalShape }),
  { ...coreDefaults, ...servicesDefaults, ...formDefaults, ...blogDefaults, ...legalDefaults },
);
