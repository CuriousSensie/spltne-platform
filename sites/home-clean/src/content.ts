import { defineContent, list, metaSection, section, text, title } from "@spletne/content";

const room = (label: string) => section(label, {
  name: text("Room name", { max: 30 }),
  alt: text("Image description"),
  routine: text("Every visit", { max: 155 }),
  extra: text("By agreement", { max: 135 }),
});

const tool = (label: string) => section(label, {
  name: text("Product", { max: 40 }),
  use: text("How it's used"),
});

const question = section("Question and answer", {
  ask: text("Question"),
  answer: text("Answer", { multiline: true, max: 360 }),
});

export const content = defineContent(
  section("Home Clean", {
    seo: metaSection(),
    identity: section("Business details", {
      logo: text("Logo description"),
      skip: text("Skip to main link"),
      call: text("Header call button"),
      person: text("Customer contact"),
      mobile: text("Mobile number"),
      email: text("Email"),
      address: text("Address"),
      neighbourhood: text("Neighbourhood"),
      company: text("Legal name"),
      office: text("Office number"),
      officeLabel: text("Office label"),
    }),
    saturday: section("Introduction", {
      area: text("Service and location"),
      heading: title("Headline"),
      details: text("Frequency and supplies"),
      call: text("Call contact"),
      write: text("Write email"),
      quote: text("Customer quote"),
      author: text("Attribution"),
    }),
    cupboard: section("Kitchen illustration", {
      open: text("Open doors", { max: 35 }),
      close: text("Close doors", { max: 35 }),
      outside: text("Exterior cleaning", { max: 72 }),
      inside: text("Interior cleaning", { max: 72 }),
    }),
    scope: section("Cleaning plan", {
      heading: text("Heading"),
      routine: text("Regular service label"),
      extra: text("Extra service label"),
      kitchen: room("Kitchen"),
      bathroom: room("Bathroom"),
      lounge: room("Living room"),
      bedroom: room("Bedroom"),
    }),
    kit: section("Equipment", {
      heading: text("Heading"),
      vacuum: tool("Vacuum"),
      cloth: tool("Cloths"),
      mop: tool("Floor care"),
      mopAlt: text("Floor care photo description"),
    }),
    upholstery: section("Commercial upholstery example", {
      heading: text("Heading"),
      advice: text("Call advice"),
      credit: text("Photo credit"),
      before: text("Before label"),
      beforeAlt: text("Before photo description"),
      after: text("After label"),
      afterAlt: text("After photo description"),
    }),
    visit: section("Company and common questions", {
      heading: text("Heading"),
      history: text("Company history"),
      vanAlt: text("Van illustration description"),
      questions: list("Frequently asked questions", question, 5),
      feedback: question,
    }),
    phonebook: section("Enquiry", {
      heading: text("Heading"),
      preparation: text("What to tell us", { multiline: true, max: 350 }),
      agreement: text("Next steps"),
      officeNote: text("Office cleaning"),
    }),
  }),
  {
    seo: {
      title: "Home Clean | Redno čiščenje doma v Ljubljani in okolici",
      description: "Stanovanja in hiše čistimo tedensko, na 14 dni ali mesečno. Prinesemo svoja čistila in opremo. Za ponudbo pokličite Majo na 041 632 903.",
    },
    identity: {
      logo: "Home Clean",
      skip: "Preskoči na vsebino",
      call: "Pokličite",
      person: "Maja Janžekovič",
      mobile: "041 632 903",
      email: "info@home-clean.si",
      address: "Popovičeva ulica 8, 1000 Ljubljana",
      neighbourhood: "Bežigrad",
      company: "TOTAL SYSTEM d.o.o., Ljubljana",
      office: "01 565 34 98",
      officeLabel: "Pisarna",
    },
    saturday: {
      area: "Redno čiščenje doma v Ljubljani in okolici",
      heading: { before: "Naj bo sobota ", em: "spet vaša." },
      details: "Stanovanje ali hišo vam očistimo vsak teden, na 14 dni ali enkrat na mesec. Čistila in sesalnik prinesemo s seboj.",
      call: "Pokličite Majo",
      write: "Pišite nam",
      quote: "Pri nas redno čistijo. Smo zelo zadovoljni, brez pripomb. Držijo se termina.",
      author: "Tomaž Š.",
    },
    cupboard: {
      open: "Odprite omarico",
      close: "Zaprite omarico",
      outside: "Vratca obrišemo ob vsakem obisku.",
      inside: "Notranjost očistimo po predhodnem dogovoru.",
    },
    scope: {
      heading: "Kaj vse očistimo?",
      routine: "Ob vsakem obisku",
      extra: "Po dogovoru",
      kitchen: {
        name: "Kuhinja",
        alt: "Kuhinjski otok in stenske omarice",
        routine: "Obrišemo pulte, omarice in aparate od zunaj. Tla posesamo in pomijemo.",
        extra: "Očistimo tudi notranjost omaric, hladilnika in pečice.",
      },
      bathroom: {
        name: "Kopalnica",
        alt: "Kad in umivalnik z ogledalom",
        routine: "Očistimo stenske in talne ploščice, ogledala, prho ali kad, stranišče in armature.",
        extra: "Pomijemo dostopna okna, tudi v drugih prostorih.",
      },
      lounge: {
        name: "Dnevna soba",
        alt: "Preproga pred kavčem",
        routine: "Obrišemo pohištvo, posesamo preproge in pomijemo tla.",
        extra: "Globinsko očistimo preproge in sedežno garnituro.",
      },
      bedroom: {
        name: "Spalnica",
        alt: "Spalnica z nočnima omaricama",
        routine: "Pobrišemo prah s pohištva in svetil. Posesamo in pomijemo tudi pod posteljo.",
        extra: "Zamenjamo posteljnino in očistimo omare od znotraj.",
      },
    },
    kit: {
      heading: "Vaš sesalnik lahko ostane v omari.",
      vacuum: { name: "Numatic Henry", use: "Za sesanje tal in preprog uporabljamo sesalnik s filtrirno vrečko HEPA." },
      cloth: { name: "Vileda PVA", use: "S temi krpami brišemo trde površine, denimo kuhinjski pult." },
      mop: { name: "Rekola Reflex", use: "Tla ročno pomijemo s krpo iz mikrovlaken." },
      mopAlt: "Talno brisalo Rekola Reflex na ploščicah",
    },
    upholstery: {
      heading: "Ko sesanje ni dovolj",
      advice: "Če želite globinsko čiščenje, nam ob klicu povejte, za kakšno preprogo ali sedežno garnituro gre.",
      credit: "Globinsko čiščenje oblazinjenih stolov v poslovnem prostoru. Fotografiji je prispevalo podjetje Total System, ki stoji za znamko Home Clean.",
      before: "Pred čiščenjem",
      beforeAlt: "Madeži na rumenih sedežih pred čiščenjem",
      after: "Po čiščenju",
      afterAlt: "Rumeni sedeži po globinskem čiščenju",
    },
    visit: {
      heading: "Kdo pride k vam domov?",
      history: "Home Clean je znamka družinskega podjetja Total System iz Ljubljane. S čiščenjem se ukvarjamo od leta 1992.",
      vanAlt: "Ilustracija vozila Home Clean pred hišo",
      questions: [
        { ask: "Komu zaupam svoj dom?", answer: "Pri vas čistijo naše redno zaposlene in usposobljene čistilke. Vse govorijo slovensko. Opravljeno delo preverjajo nadzorniki." },
        { ask: "Ali pridete tudi izven Ljubljane?", answer: "Da, čistimo tudi v okolici Ljubljane. Ob klicu povejte svoj kraj, da preverimo, ali pridemo do vas." },
        { ask: "Kaj če moram prestaviti obisk?", answer: "Prosimo, da nas o spremembi obvestite vsaj 24 ur prej." },
      ],
      feedback: { ask: "Na koga se obrnem, če kaj spregledate?", answer: "Pokličite Majo Janžekovič in ji povejte, kaj smo spregledali." },
    },
    phonebook: {
      heading: "Kako pogosto bi vam prišla prav pomoč?",
      preparation: "Povejte nam, kje živite, koliko kvadratnih metrov meri vaš dom in kako pogosto naj pridemo. Omenite še dodatna opravila, da jih upoštevamo pri ponudbi.",
      agreement: "Za termin se dogovorimo po telefonu. Po potrebi si prostore prej ogledamo.",
      officeNote: "Čistimo tudi manjše poslovne prostore.",
    },
  },
);

export type Copy = typeof content.defaults;
