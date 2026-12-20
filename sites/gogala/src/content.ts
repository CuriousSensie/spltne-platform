import { defineContent, list, metaSection, section, text } from "@spletne/content";

const method = (label: string) => section(label, {
  tab: text("Choice label", { max: 24 }),
  title: text("Heading", { max: 70 }),
  body: text("Description", { multiline: true, max: 480 }),
  caption: text("Image caption"),
  alt: text("Image alt text"),
});

const source = (label: string) => section(label, {
  label: text("Link label"),
  url: text("Link URL", { max: 500 }),
});

const photo = (label: string) => section(label, {
  alt: text("Image alt text"),
  caption: text("Image caption"),
});

const chapter = (label: string) => section(label, {
  year: text("Year", { max: 12 }),
  title: text("Heading"),
  body: text("Description", { multiline: true }),
});

export const content = defineContent(section("Website", {
  meta: metaSection(),
  brand: section("Brand", {
    name: text("Company name"),
    logoAlt: text("Logo alt text"),
    call: text("Call button label"),
    skip: text("Skip link label"),
  }),
  hero: section("Hero", {
    place: text("Place"),
    title: text("Heading"),
    body: text("Introduction", { multiline: true }),
    methodLink: text("Service link label"),
    photo: photo("Illustration"),
  }),
  methods: section("Sewer services", {
    title: text("Heading"),
    intro: text("Introduction"),
    tabsLabel: text("Tab list name"),
    drain: method("Indoor drains"),
    line: method("Pressure cleaning"),
    camera: method("Camera inspection"),
  }),
  proof: section("Field evidence", {
    title: text("Heading"),
    van: photo("Archive van photo"),
    tanker: photo("Archive tanker photo"),
    referenceTitle: text("Municipal reference heading"),
    referenceBody: text("Municipal reference text", { multiline: true }),
    referenceSource: source("Municipal source"),
    listingBody: text("Domplan listing text"),
    listingSource: source("Domplan source"),
  }),
  other: section("Additional services", {
    title: text("Heading"),
    equipmentTitle: text("Equipment cleaning heading"),
    equipmentBody: text("Equipment cleaning description", { multiline: true }),
    publicTitle: text("Public services heading"),
    publicBody: text("Public services description", { multiline: true }),
    publicSource: source("Public services source"),
    hireTitle: text("Cabin hire heading"),
    hireBody: text("Cabin hire description", { multiline: true }),
    hireLink: text("Cabin hire call button label"),
  }),
  history: section("Local history", {
    title: text("Heading"),
    addressLabel: text("Office label"),
    start: chapter("Early work"),
    registration: chapter("Current company"),
    source: source("History source"),
  }),
  contact: section("Contact", {
    title: text("Heading"),
    body: text("Introduction"),
    promptTitle: text("Call checklist heading"),
    prompts: list("Call checklist", text("Checklist item"), 6),
    phone: text("Phone display"),
    phoneTel: text("International phone number"),
    phoneLabel: text("Phone label"),
    email: text("Email address"),
    emailLabel: text("Email label"),
    address: text("Registered office"),
  }),
}), {
  meta: {
    title: "Čiščenje Gogala | Odtoki, kanalizacija in pregled cevi",
    description: "Čiščenje Gogala iz Britofa pri Kranju. Odmaševanje odtokov, visokotlačno čiščenje kanalizacije, pregled cevi s kamero in najem mobilnih WC kabin.",
  },
  brand: {
    name: "Čiščenje Gogala d.o.o.",
    logoAlt: "Čiščenje Gogala d.o.o.",
    call: "Pokličite",
    skip: "Preskoči na vsebino",
  },
  hero: {
    place: "Britof pri Kranju",
    title: "Od zamašenega odtoka do pregleda kanalizacije",
    body: "Odmašujemo hišne odtoke, visokotlačno čistimo kanalizacijske vode in pregledamo cevi s kamero. Za lastnike, upravnike in vzdrževalce objektov.",
    methodLink: "Poglejte storitve",
    photo: {
      alt: "Prerez ceste z odprtim jaškom in kanalizacijsko cevjo pod površjem.",
      caption: "Ilustracija prereza kanalizacije",
    },
  },
  methods: {
    title: "Kaj potrebujete?",
    intro: "Izberite, kje se kaže težava ali kakšen pregled želite.",
    tabsLabel: "Storitve za odtoke in kanalizacijo",
    drain: {
      tab: "Odtok",
      title: "Odmaševanje odtokov",
      body: "Za zamašitev pri umivalniku, prhi, stranišču ali talnem odtoku. Manjše notranje odtočne cevi očistimo z jekleno spiralo.",
      caption: "Shema čiščenja s spiralo",
      alt: "Ponazoritev spirale v zaviti odtočni cevi.",
    },
    line: {
      tab: "Kanal",
      title: "Visokotlačno čiščenje",
      body: "Večje vode med jaški izpiramo z vodo pod visokim tlakom. Tako odstranimo pesek, maščobo in druge usedline iz fekalnih in meteornih vodov.",
      caption: "Jašek s cevmi iz arhiva Gogala",
      alt: "Delovni cevi segata v odprt jašek.",
    },
    camera: {
      tab: "Kamera",
      title: "Pregled cevi s kamero",
      body: "Kamera pokaže stanje notranjosti cevi in pomaga poiskati vzrok ponavljajočih se težav. Ob dogovoru za pregled vprašajte za posnetek in poročilo o ugotovitvah.",
      caption: "Pogled v cev iz arhiva Gogala",
      alt: "Pogled vzdolž notranjosti cevi, v kateri so vidni stiki.",
    },
  },
  proof: {
    title: "Delo na Gorenjskem",
    van: { alt: "Odprt zadnji del rumenega Gogalinega kombija ob odprtem jašku.", caption: "Kombi pri jašku · arhiv Gogala" },
    tanker: { alt: "Oranžna cisterna z delovno cevjo ob reki.", caption: "Cisterna z delovno cevjo · arhiv Gogala" },
    referenceTitle: "Čiščenje po poplavah v Gorenji vasi",
    referenceBody: "Občina Gorenja vas–Poljane je Čiščenje Gogala d.o.o. navedla pri čiščenju fekalne kanalizacije in meteornih vodov po poplavah 4. avgusta 2023.",
    referenceSource: {
      label: "Zaključni račun občine za 2024, str. 20",
      url: "https://www.obcina-gvp.si/assets/2019_dalje/proracun/ZR_2024/obrazlozitve-zakljucnega-racuna-proracuna.pdf#page=20",
    },
    listingBody: "Domplan objavlja naš kontakt med izvajalci za čiščenje kanalizacije.",
    listingSource: { label: "Seznam izvajalcev Domplana", url: "https://domplan.si/vzdrzevanje/" },
  },
  other: {
    title: "Od vzdrževanja do mobilnih sanitarij",
    equipmentTitle: "Praznjenje in čiščenje",
    equipmentBody: "Z upravniki in vzdrževalci se dogovorimo za čiščenje lovilcev maščob, peskolovov in črpališč. Ob klicu povejte vrsto naprave in kako je dostopna.",
    publicTitle: "Greznice in male čistilne naprave",
    publicBody: "Za praznjenje greznic in prevzem blata iz malih komunalnih čistilnih naprav na območju Komunale Kranj se obrnite na Komunalo Kranj.",
    publicSource: {
      label: "Navodila Komunale Kranj",
      url: "https://www.komunala-kranj.si/ravnanje-z-odpadnimi-vodami/greznice-in-male-komunalne-cistilne-naprave",
    },
    hireTitle: "Najem mobilnih WC kabin",
    hireBody: "Za gradbišča in prireditve. Sporočite kraj, predvideno število uporabnikov in trajanje najema. Dogovorimo se o dostavi, čiščenju med najemom in prevzemu.",
    hireLink: "Vprašajte za najem",
  },
  history: {
    title: "Iz Britofa pri Kranju",
    addressLabel: "Sedež družbe",
    start: {
      year: "1974",
      title: "Začetki pri hišnih odtokih",
      body: "Po zapisani zgodovini podjetja je Marko Gogala takrat začel čistiti hišne odtoke. Z leti se je delo razširilo na večje vode.",
    },
    registration: {
      year: "2023",
      title: "Vpis sedanje družbe",
      body: "Čiščenje Gogala d.o.o. je bilo v poslovni register vpisano 8. decembra 2023.",
    },
    source: { label: "Zgodovina podjetja", url: "http://www.gogala.si/info/zgodovina-podjetja/" },
  },
  contact: {
    title: "Povejte, kje se je zataknilo",
    body: "S podatki o kraju in dostopu se lažje dogovorimo, kakšen poseg potrebujete.",
    promptTitle: "Ob klicu povejte",
    prompts: ["Kraj in vrsta objekta", "Kje se kaže težava", "Ali se ponavlja in ali je jašek dostopen"],
    phone: "040 893 644",
    phoneTel: "+38640893644",
    phoneLabel: "Telefon",
    email: "anze@gogala.si",
    emailLabel: "E-pošta",
    address: "Britof 27, 4000 Kranj",
  },
});

export type Content = typeof content.defaults;
