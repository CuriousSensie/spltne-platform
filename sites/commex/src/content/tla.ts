import { list, section, text } from "@spletne/content";

export const tlaShape = {
  tla: section("Floors and stone", {
    eyebrow: text("Eyebrow", { max: 40 }),
    dim: text("Dimension label", { max: 12 }),
    title: text("Heading", { max: 70 }),
    lead: text("Lead", { multiline: true, max: 200 }),
    items: list(
      "Entries",
      section("Entry", { name: text("Name", { max: 40 }), text: text("Text", { multiline: true, max: 260 }) }),
      4,
    ),
    plates: list(
      "Photos",
      section("Photo", { alt: text("Alt text", { max: 120 }), caption: text("Caption", { max: 80 }) }),
      3,
    ),
  }),
};

export const tlaDefaults = {
  tla: {
    eyebrow: "02 · Tla in kamen",
    dim: "0 m",
    title: "Tla in kamen: strojno čiščenje, obnova in zaščita",
    lead: "Delamo po navodilih proizvajalcev talnih oblog, med drugim DLW, Forbo, Desso, Ege, Heuga in Besmer Sommer.",
    items: [
      {
        name: "Strojno čiščenje tal",
        text: "Tekstilne obloge, PVC in guma, keramika in neglazirane ploščice, terazzo, tlakovci in epoksidne površine. Strojno ribanje, odstranjevanje starih premazov in nanos novih zaščitnih premazov.",
      },
      {
        name: "Obnova in nega naravnega kamna",
        text: "Marmorju in terazzu vrnemo prvotni sijaj z brušenjem po sistemu Kunzle&Tasin iz Italije. Sledita impregnacija in nega.",
      },
      {
        name: "Oljenje lesenih talnih oblog",
        text: "Parket in druge lesene površine zaščitimo z naravnimi olji, najpogosteje z lanenim. Sušeča olja v približno 24 urah naredijo suh film, po katerem je že mogoče hoditi.",
      },
    ],
    plates: [
      { alt: "Poliran kamnit tlak velike avle z odsevi svetil", caption: "Poliran kamnit tlak v avli" },
      { alt: "Brusilni stroj na kamnitem tlaku", caption: "Strojno brušenje kamnitega tlaka" },
      { alt: "Stroj za brušenje na svetlem marmornem tlaku", caption: "Brušenje marmornih tal" },
    ],
  },
};
