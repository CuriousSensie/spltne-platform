import { list, section, text, title } from "@spletne/content";

export const heroShape = {
  hero: section("Hero", {
    eyebrow: text("Eyebrow", { max: 60 }),
    title: title("Main heading"),
    lead: text("Lead", { multiline: true, max: 260 }),
    primary: text("Primary button (opens e-mail)", { max: 40 }),
    secondary: text("Text before the phone number", { max: 30 }),
    photoAlt: text("Photo alt text", { max: 120 }),
    photoCaption: text("Photo caption", { max: 80 }),
    plateLabel: text("Plate label (before the number)", { max: 8 }),
    rulerLabel: text("Height ruler aria-label", { max: 60 }),
  }),
  proof: section("Proof strip (only verified facts)", {
    items: list(
      "Facts",
      section("Fact", { value: text("Value", { max: 40 }), label: text("Description", { max: 90 }) }),
      4,
    ),
    plaqueAlt: text("Plaque logo alt text", { max: 80 }),
  }),
};

export const heroDefaults = {
  hero: {
    eyebrow: "Čistilni servis · Novo mesto · od leta 1992",
    title: { before: "Čistimo od tal do ", em: "strehe", after: ", do 40 metrov višine." },
    lead: "Commex Service Group skrbi za poslovne, proizvodne in javne prostore na Dolenjskem, v Posavju in Beli krajini. Redno čiščenje, strojna nega tal in pranje fasad na višini pri enem izvajalcu.",
    primary: "Zahtevajte ponudbo",
    secondary: "Ali pokličite",
    photoAlt: "Delavec na dvižni ploščadi pere fasado poslovne stavbe",
    photoCaption: "Pranje fasade z dvižne ploščadi",
    plateLabel: "Sl.",
    rulerLabel: "Lestvica višine v metrih",
  },
  proof: {
    items: [
      { value: "Od 1992", label: "na trgu v Novem mestu" },
      { value: "Srebrna plaketa", label: "Obrtno-podjetniške zbornice Slovenije za 25 let dela v obrti" },
      { value: "Do 40 m", label: "pranje fasad na višini z dvižnimi košarami in dvigali" },
      { value: "Dolenjska, Posavje, Bela krajina", label: "območje dela; po dogovoru po vsej Sloveniji" },
    ],
    plaqueAlt: "Logotip Obrtno-podjetniške zbornice Slovenije",
  },
};
