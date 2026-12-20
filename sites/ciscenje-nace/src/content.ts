import { brandSection, defineContent, footerSection, metaSection, section, text } from "@spletne/content";

const detail = (label: string) => section(label, {
  label: text("Label"),
  description: text("Description", { multiline: true }),
});

const scope = (label: string) => section(label, {
  place: text("Premises"),
  work: text("Cleaning scope"),
  occasion: text("Frequency or occasion"),
});

const workPhoto = (label: string) => section(label, {
  title: text("Title"),
  description: text("Caption"),
  alt: text("Image description"),
});

export const content = defineContent(
  section("Website", {
    meta: metaSection(),
    brand: brandSection(),
    contact: section("Contact and service area", {
      title: text("Title"),
      description: text("Description", { multiline: true }),
      phoneLabel: text("Telephone label"),
      phoneDisplay: text("Phone (as shown)", { max: 30 }),
      phoneTel: text("Phone (international number)", { max: 20 }),
      emailLabel: text("E-mail label"),
      email: text("E-mail address", { max: 80 }),
      addressLabel: text("Registered office label"),
      address: text("Registered office address", { max: 100 }),
      fallback: text("No contact details message"),
    }),
    hero: section("Introduction and photo details", {
      location: text("Introduction label"),
      title: text("First line of title"),
      secondLine: text("Second line of title"),
      description: text("Description", { multiline: true }),
      photoAlt: text("Image description"),
      photoCaption: text("Image caption"),
      detailTitle: text("Loupe title"),
      grinder: detail("Grinder detail"),
      marks: detail("Surface detail"),
    }),
    services: section("Cleaning scope and site visit", {
      title: text("Title"),
      description: text("Introduction", { multiline: true }),
      placeLabel: text("Premises column label"),
      workLabel: text("Scope column label"),
      occasionLabel: text("Frequency column label"),
      business: scope("Business premises"),
      shared: scope("Shared spaces"),
      renovation: scope("After construction"),
      visitTitle: text("Site-visit heading"),
      visitDescription: text("Site-visit fundamentals", { multiline: true }),
      preparation: text("What to tell us when you call", { multiline: true }),
      appointment: text("Site-visit link label"),
    }),
    stone: section("Stone surfaces", {
      title: text("Title"),
      description: text("Description", { multiline: true }),
      diagramLabel: text("Illustration label"),
      floor: detail("Stone floors"),
      sill: detail("Window sills"),
      worktop: detail("Worktops"),
    }),
    work: section("Work photographs", {
      title: text("Title"),
      upholstery: workPhoto("Upholstery photo"),
      timber: workPhoto("Terrace photo"),
      credit: text("Publisher credit"),
    }),
    footer: footerSection(),
  }),
  {
    meta: {
      title: "Čistilni servis Nace | Čiščenje in brušenje kamna, Kranj",
      description: "Čistilni servis Nace iz Kranja. Redno in generalno čiščenje, čiščenje oblazinjenega pohištva ter brušenje kamna na Gorenjskem in v okolici.",
    },
    brand: {
      name: "Čistilni servis Nace d.o.o.",
      logoAlt: "Čistilni servis Nace d.o.o.",
      callLabel: "Pokličite",
      skip: "Preskoči na vsebino",
    },
    contact: {
      title: "Iz Kranja na Gorenjsko",
      description: "Sedež imamo v Britofu pri Kranju. Čistimo na Gorenjskem in v okolici.",
      phoneLabel: "Telefon",
      phoneDisplay: "051 203 915",
      phoneTel: "+38651203915",
      emailLabel: "E-pošta",
      email: "info@ciscenje-nace.si",
      addressLabel: "Sedež podjetja",
      address: "Britof 94, 4000 Kranj",
      fallback: "Podatki za stik trenutno niso na voljo.",
    },
    hero: {
      location: "Čistilni servis iz Kranja",
      title: "Čiščenje prostorov.",
      secondLine: "Brušenje kamna.",
      description: "Čistimo poslovne prostore, stopnišča in stanovanja. Brusimo tudi kamnita tla, okenske police in delovne pulte.",
      photoAlt: "Upravljavec z vrtljivim strojem brusi kamnito ploščad pred vhodom.",
      photoCaption: "Brušenje kamnite ploščadi",
      detailTitle: "Brušenje od blizu",
      grinder: {
        label: "Brusilni kolut",
        description: "Vrtljivi kolut brusi kamnito ploščad.",
      },
      marks: {
        label: "Sledi na kamnu",
        description: "Na kamniti površini so vidni loki, ki jih je zarisal kolut.",
      },
    },
    services: {
      title: "Kaj vključuje čiščenje?",
      description: "Za poslovne prostore se z naročnikom, lastnikom ali upravnikom vnaprej dogovorimo o načrtu čiščenja.",
      placeLabel: "Prostor",
      workLabel: "Obseg dela",
      occasionLabel: "Pogostost ali priložnost",
      business: {
        place: "Poslovni prostori",
        work: "Redno čiščenje pisarn in trgovin.",
        occasion: "Dnevno, tedensko ali mesečno",
      },
      shared: {
        place: "Večstanovanjske stavbe",
        work: "Čiščenje stopnišč in skupnih prostorov.",
        occasion: "Po dogovoru",
      },
      renovation: {
        place: "Stanovanja in poslovni prostori",
        work: "Generalno čiščenje, tudi steklenih površin ter tekstilnih in drugih talnih oblog.",
        occasion: "Po gradbenih in obrtniških delih",
      },
      visitTitle: "Končna cena po ogledu",
      visitDescription: "Pri določitvi cene upoštevamo vrsto dela, vrsto umazanije in velikost površine.",
      preparation: "Ob klicu nam povejte kraj in kaj želite očistiti ali obrusiti.",
      appointment: "Pokličite za ogled",
    },
    stone: {
      title: "Brušenje kamnitih površin",
      description: "Pri ogledu nam pokažite, kateri del kamnite površine želite obrusiti.",
      diagramLabel: "Shematski prikaz površin",
      floor: { label: "Kamnita tla", description: "Brušenje in obnova talnih površin." },
      sill: { label: "Okenske police", description: "Brušenje kamnitih okenskih polic." },
      worktop: { label: "Delovni pulti", description: "Brušenje kamnitih delovnih pultov." },
    },
    work: {
      title: "Od oblazinjenja do zunanjih površin",
      upholstery: {
        title: "Čiščenje oblazinjenja",
        description: "Nastavek za čiščenje na sedežni garnituri.",
        alt: "Roka vodi nastavek za čiščenje po bež sedežni garnituri.",
      },
      timber: {
        title: "Ureditev okolice",
        description: "Detajl lesene terase iz profila podjetja. Za zunanja dela se dogovorimo posebej.",
        alt: "Od blizu posnete lesene deske ob robu terase.",
      },
      credit: "Vir fotografij: Povezujemo.si",
    },
    footer: { line: "Čistilni servis Nace d.o.o." },
  },
);

export type SiteContent = typeof content.defaults;
