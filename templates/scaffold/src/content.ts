import { brandSection, contactDetailsSection, defineContent, heroSection, metaSection, section, servicesSection } from "@spletne/content";

/**
 * Every visible string on this site lives here, so the partner can edit it in the admin. No string literals
 * in JSX (checked by `spletne lint`). Template track: compose the shared section schemas from
 * `@spletne/content` (sections.ts); 6 sections max out of the vertical's menu, 7 hard limit (playbook/RULES.md).
 */
export const content = defineContent(
  section("Website", {
    meta: metaSection(),
    brand: brandSection(),
    contact: contactDetailsSection(),
    hero: heroSection(),
    services: servicesSection(),
  }),
  {
    meta: { title: "Ime podjetja", description: "Kratek opis podjetja." },
    brand: { name: "Ime podjetja", logoAlt: "Ime podjetja", callLabel: "Pokličite", skip: "Preskoči na vsebino" },
    contact: {
      phoneDisplay: "000 000 000", phoneTel: "+38600000000", email: "info@example.si",
      street: "Ulica 1", city: "1000 Ljubljana", facebookLabel: "", facebookUrl: "",
    },
    hero: {
      eyebrow: "Dejavnost, kraj",
      title: { before: "Dobrodošli pri ", em: "našem podjetju" },
      sub: "Tukaj je prostor za kratek opis, ki ga lahko spremenite v administraciji.",
      primaryCta: "Pokličite",
      secondaryCta: "Pišite nam",
      photoAlt: "Fotografija podjetja",
    },
    services: {
      eyebrow: "Storitve",
      title: { before: "Naše ", em: "storitve" },
      intro: "Kratek uvod.",
      groups: [{ name: "Skupina storitev", lead: "Kratek opis skupine.", items: [{ name: "Prva storitev", body: "Opis prve storitve." }] }],
    },
  },
);
