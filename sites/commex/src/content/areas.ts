import { list, section, text } from "@spletne/content";

export const areasShape = {
  areas: section("Areas index", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: text("Heading", { max: 70 }),
    lead: text("Lead", { multiline: true, max: 180 }),
    open: text("Row action", { max: 16 }),
    items: list(
      "Areas",
      section("Area", {
        n: text("Number", { max: 4 }),
        name: text("Name", { max: 40 }),
        summary: text("Summary", { multiline: true, max: 150 }),
      }),
      4,
    ),
  }),
};

export const areasDefaults = {
  areas: {
    eyebrow: "Področja dela",
    title: "Štiri področja dela pod isto streho",
    lead: "Od vsakodnevnega čiščenja pisarn do pranja fasad z dvigali, pa tudi svetovanje pri nakupu opreme.",
    open: "Več",
    items: [
      {
        n: "01",
        name: "Čiščenje prostorov",
        summary:
          "Vsakodnevno, tedensko in periodično čiščenje poslovnih in proizvodnih prostorov, generalna čiščenja in čiščenje po gradnji.",
      },
      {
        n: "02",
        name: "Tla in kamen",
        summary: "Strojno čiščenje vseh vrst tal, brušenje in nega naravnega kamna ter oljenje lesenih talnih oblog.",
      },
      {
        n: "03",
        name: "Višinska dela",
        summary: "Okna, fasade, strehe in sončne celice: do 12 m neposredno s tal, do 40 m z dvižnimi košarami in dvigali.",
      },
      {
        n: "04",
        name: "Trgovina in zastopstvo",
        summary: "Svetovanje pri nakupu čistil, pripomočkov, sesalne tehnike in čistilnih strojev ter predpražniki.",
      },
    ],
  },
};
