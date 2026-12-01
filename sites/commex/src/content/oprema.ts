import { list, section, text } from "@spletne/content";

export const opremaShape = {
  oprema: section("Trade and representation", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: text("Heading", { max: 70 }),
    lead: text("Lead", { multiline: true, max: 220 }),
    items: list(
      "Entries",
      section("Entry", { name: text("Name", { max: 40 }), text: text("Text", { multiline: true, max: 280 }) }),
      2,
    ),
    brands: section("Brands and agencies (hidden while the list is empty)", {
      title: text("Heading", { max: 40 }),
      items: list("Brands", text("Brand", { max: 40 }), 12),
    }),
    cta: text("Button (opens e-mail)", { max: 40 }),
  }),
};

export const opremaDefaults = {
  oprema: {
    eyebrow: "04 · Trgovina in zastopstvo",
    title: "Oprema in svetovanje pri nakupu",
    lead: "Z lastnim sistemom čiščenja povezujemo storitve, sanitarno-higienske rešitve in svetovanje pri nakupu opreme.",
    items: [
      {
        name: "Čistila, pripomočki in stroji",
        text: "Svetujemo pri izbiri čistil, pripomočkov, sesalne tehnike in čistilnih strojev, tudi na podlagi lastnih izkušenj s stroji in sredstvi, ki jih uporabljamo pri delu.",
      },
      {
        name: "Predpražniki in tekači",
        text: "Zunanji in notranji predpražniki zmanjšajo vnos nečistoč in vode ter tveganje zdrsov. Zunanji, iz vinilnih zank, so nedrseči tudi ob vlagi, barve na UV-žarkih ne bledijo, čistimo pa jih s sesanjem ali pranjem.",
      },
    ],
    brands: { title: "Zastopstva in blagovne znamke", items: [] as string[] },
    cta: "Povprašajte o opremi",
  },
};
