import { list, section, text } from "@spletne/content";

export const podjetjeShape = {
  podjetje: section("Company", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: text("Heading", { max: 80 }),
    p1: text("Paragraph 1", { multiline: true, max: 320 }),
    p2: text("Paragraph 2", { multiline: true, max: 320 }),
    p3: text("Paragraph 3", { multiline: true, max: 200 }),
    quote: text("Quote", { max: 80 }),
    quoteSource: text("Quote source", { max: 60 }),
    plaque: section("Plaque", {
      title: text("Heading", { max: 30 }),
      text: text("Text", { max: 90 }),
    }),
    brands: section("Equipment and agent makers", {
      title: text("Heading", { max: 80 }),
      items: list("Names", text("Name", { max: 30 }), 20),
    }),
  }),
};

export const podjetjeDefaults = {
  podjetje: {
    eyebrow: "Podjetje",
    title: "Podjetje v domači lasti, v Novem mestu od leta 1992",
    p1: "Commex se ukvarja z vsemi vrstami čiščenj, še posebej s čiščenjem na višini. Najbolj smo dejavni na Dolenjskem, v Posavju in Beli krajini, po dogovoru pa delamo po vsej Sloveniji.",
    p2: "Naše poslanstvo je uporabnikom omogočiti udobno bivanje in zdravo okolje. Z naložbami v nove tehnologije in posebne storitve smo skupaj s partnerji razvili lasten sistem čiščenja.",
    p3: "Pri novih strankah začnemo po človeški plati, šele nato po tehnični. Posel so ljudje.",
    quote: "Ljudje smo posel in ne obratno.",
    quoteSource: "Iz predstavitve podjetja pri OOZ Novo mesto",
    plaque: { title: "Srebrna plaketa", text: "za 25 let dela v obrti, Obrtno-podjetniška zbornica Slovenije" },
    brands: {
      title: "Delamo s stroji in sredstvi proizvajalcev, kot so",
      items: [
        "Tennant",
        "Taski",
        "Ghibli",
        "Kunzle&Tasin",
        "Nilfisk-Advance",
        "Filmop",
        "Ettore",
        "Vileda",
        "Buzil-Werk",
        "Diversey",
        "Ecolab",
        "Kiehl",
        "Akemi",
      ],
    },
  },
};
