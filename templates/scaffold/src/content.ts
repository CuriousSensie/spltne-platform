import { defineContent, image, list, section, text, title } from "@spletne/content";

/**
 * Every visible string on this site lives here, so the partner can edit it
 * in the admin. No string literals in JSX (checked by `spletne lint`).
 */
export const content = defineContent(
  section("Website", {
    meta: section("Search engines & browser tab", {
      title: text("Tab title", { max: 70 }),
      description: text("Description", { multiline: true, max: 200 }),
    }),
    hero: section("Hero", {
      title: title("Main heading"),
      sub: text("Subtitle", { multiline: true }),
      cta: text("Button", { max: 40 }),
      photo: image("Image"),
    }),
    features: list("Features", section("Feature", { name: text("Title"), body: text("Description", { multiline: true }) }), 8),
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
