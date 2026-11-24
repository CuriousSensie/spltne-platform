import { defineContent, image, list, section, text, title } from "@spletne/content";

/**
 * Every visible string on this site lives here, so the partner can edit it
 * in the admin. No string literals in JSX (checked by `spletne lint`).
 */
export const content = defineContent(
  section("Spletna stran", {
    meta: section("Iskalniki in zavihek", {
      title: text("Naslov zavihka", { max: 70 }),
      description: text("Opis", { multiline: true, max: 200 }),
    }),
    hero: section("Uvod", {
      title: title("Glavni naslov"),
      sub: text("Podnaslov", { multiline: true }),
      cta: text("Gumb", { max: 40 }),
      photo: image("Slika"),
    }),
    features: list("Prednosti", section("Prednost", { name: text("Naslov"), body: text("Opis", { multiline: true }) }), 8),
  }),
  {
    meta: { title: "Ime podjetja", description: "Kratek opis podjetja." },
    hero: {
      title: { before: "Dobrodošli pri ", em: "našem podjetju" },
      sub: "Tukaj je prostor za kratek opis, ki ga lahko spremenite v administraciji.",
      cta: "Kontakt",
      photo: { src: "", alt: "Fotografija podjetja" },
    },
    features: [{ name: "Prva prednost", body: "Opis prve prednosti." }],
  },
);
