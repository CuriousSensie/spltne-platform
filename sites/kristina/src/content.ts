import {
  brandSection, contactDetailsSection, ctaSection, defineContent, footerSection,
  heroSection, metaSection, section, text, title,
} from "@spletne/content";

// Each location on the model and each illustrated surface has a fixed counterpart in the artwork.
const detail = (label: string) => section(label, {
  name: text("Label", { max: 18 }),
  body: text("Description", { multiline: true, max: 200 }),
});

const room = (label: string) => section(label, {
  name: text("Pin label", { max: 16 }),
  heading: text("Scope heading", { max: 48 }),
  body: text("What's included", { multiline: true, max: 200 }),
});

export const content = defineContent(
  section("Website", {
    snippet: metaSection(),
    brand: brandSection(),
    contact: contactDetailsSection(),
    enquiry: section("Email enquiry", {
      subject: text("Subject", { max: 60 }),
      body: text("Message template", { multiline: true, max: 240 }),
    }),
    welcome: heroSection(),
    house: section("Regular cleaning and house explorer", {
      title: text("Heading", { max: 36 }),
      hint: text("Instruction", { max: 32 }),
      email: text("Email action", { max: 40 }),
      office: room("Office"),
      stairs: room("Shared areas"),
      home: room("Home"),
    }),
    discretion: section("Privacy", {
      title: title("Heading"),
      home: detail("At home"),
      office: detail("In the office"),
      drawer: text("Drawer image alt text"),
      tap: text("Tap image alt text"),
    }),
    renovation: section("Deep cleaning", {
      title: title("Heading"),
      intro: text("Introduction", { multiline: true, max: 220 }),
      glass: detail("Glass"),
      blinds: detail("Blinds"),
      floor: detail("Floors"),
      alt: text("Glass image alt text"),
    }),
    radvanje: section("About and service area", {
      title: title("Heading"),
      body: text("Introduction", { multiline: true, max: 260 }),
      alt: text("Landscape alt text"),
    }),
    invitation: ctaSection(),
    imprint: footerSection(),
  }),
  {
    snippet: {
      title: "Čistilni servis Kristina | Maribor in okolica",
      description: "Družinski servis iz Maribora od leta 2008. Redno in generalno čiščenje poslovnih prostorov, stopnišč, stanovanj in hiš. Pokličite 040 396 754.",
    },
    brand: {
      name: "Čistilni servis Kristina",
      logoAlt: "Čistilni servis Kristina, logotip z modro kapljo",
      callLabel: "Pokličite",
      skip: "Preskoči na vsebino",
    },
    contact: {
      phoneDisplay: "040 396 754",
      phoneTel: "+38640396754",
      email: "info@servis-kristina.si",
      street: "Borštnikova ulica 59",
      city: "2000 Maribor",
      facebookLabel: "",
      facebookUrl: "",
    },
    enquiry: {
      subject: "Povpraševanje za čiščenje",
      body: "Kraj in vrsta prostora:\nPribližna površina v m²:\nKaj želim očistiti:\nTelefon:",
    },
    welcome: {
      eyebrow: "V Mariboru od leta 2008",
      title: { before: "Čistimo prostore. Spoštujemo vašo ", em: "zasebnost." },
      sub: "Smo družinski čistilni servis Kristina. V Mariboru in okolici čistimo pisarne, trgovine, ordinacije, stopnišča in domove.",
      primaryCta: "Pokličite",
      secondaryCta: "Pišite nam",
      photoAlt: "Maketa mariborske hiše s pisarno, stopniščem in stanovanjem.",
    },
    house: {
      title: "Redno čiščenje",
      hint: "Izberite prostor",
      email: "Povprašajte po e-pošti",
      office: {
        name: "Pisarna",
        heading: "Pisarne, trgovine in ordinacije",
        body: "Pazimo na vaše dokumente in lastnino. Dogovorimo se, katere prostore očistimo, da sodelavcem ni treba prevzeti še čiščenja.",
      },
      stairs: {
        name: "Stopnišče",
        heading: "Skupni prostori v bloku",
        body: "Poleg stopnišča očistimo tudi vhod in steklene površine. Tako se stanovalcem ni treba dogovarjati, kdo je na vrsti.",
      },
      home: {
        name: "Dom",
        heading: "Stanovanja in hiše",
        body: "Pobrišemo prah, pomijemo tla ter očistimo sanitarije in kuhinjske elemente.",
      },
    },
    discretion: {
      title: { before: "Ročaj obrišemo. ", em: "Predal ostane zaprt." },
      home: { name: "Doma", body: "Kuhinjske omarice očistimo od zunaj. Predalov in omar ne odpiramo." },
      office: { name: "V pisarni", body: "Čiščenje prilagodimo vašemu delu, da vas ne motimo pri pogovoru s strankami." },
      drawer: "Rumena rokavica z modro krpo briše ročaj zaprtega predala.",
      tap: "Brisanje kuhinjske pipe.",
    },
    renovation: {
      title: { before: "Ko mojstri odidejo" },
      intro: "Po gradbenih in obrtniških delih generalno očistimo stanovanja, hiše in poslovne prostore. Dogovorite se lahko tudi za čiščenje posameznih površin.",
      glass: { name: "Steklo", body: "Očistimo okna in druge steklene površine." },
      blinds: { name: "Žaluzije", body: "Če želite poleg stekla očistiti tudi žaluzije, nam to omenite ob klicu." },
      floor: { name: "Tla", body: "Tla strojno očistimo in po dogovoru nanesemo premaz." },
      alt: "Brisalec za steklo odstranjuje milnico z ogledala.",
    },
    radvanje: {
      title: { before: "Iz Radvanja k vam" },
      body: "Smo manjše družinsko podjetje z Borštnikove ulice v Mariboru. Delamo po mestu in v bližnji okolici. Ste nekoliko dlje? Pokličite in preverimo, ali lahko pridemo tudi do vas.",
      alt: "Pogled čez Dravo na Stari most in Lent v Mariboru.",
    },
    invitation: {
      eyebrow: "",
      title: { before: "Kaj bi radi očistili?" },
      body: "Povejte nam, kje ste, kako velik je prostor in kaj naj očistimo. Skupaj se dogovorimo za obseg dela in ceno.",
      phoneLabel: "Pokličite",
      emailLabel: "E-pošta",
      addressLabel: "Sedež podjetja",
    },
    imprint: { line: "Čistilni servis Kristina, Nataša Klajnšek s.p." },
  },
);
