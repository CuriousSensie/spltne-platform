import type { z } from "zod";
import { image, list, section, text, title } from "@spletne/content";

/** Editable text for the shared chrome, the home page and the 404 page. (Blog and services live in their own files.) */
export const coreShape = {
  meta: section("Search engines & browser tab", {
    title: text("Tab title", { max: 70 }),
    description: text("Description", { multiline: true, max: 200 }),
  }),
  brand: section("Brand", {
    name: text("Company name"),
    logoAlt: text("Logo alt text"),
    descriptor: text("Descriptor (eyebrow under hero)"),
    since: text("Founded line"),
  }),
  nav: section("Navigation & chrome", {
    blog: text("Link: blog", { max: 40 }),
    home: text("Logo link label"),
    mainNav: text("Main navigation aria-label"),
    skip: text("Skip to content"),
    backToTop: text("Back to top label"),
    breadcrumbHome: text("Breadcrumb: home"),
  }),
  contact: section("Contact details (used everywhere)", {
    company: text("Company"),
    street: text("Street"),
    city: text("Postcode and city"),
    phoneDisplay: text("Phone (display)"),
    phoneTel: text("Phone (tel: digits, no spaces)"),
    email: text("E-mail"),
    callButton: text("Button: call", { max: 50 }),
  }),
  hero: section("Hero", {
    eyebrow: text("Eyebrow"),
    title: title("Heading"),
    sub: text("Subtitle", { multiline: true }),
    cta: text("Primary button (scrolls to the contact block)", { max: 60 }),
    photo: image("Photo"),
    caption: text("Photo caption"),
    wipeButton: text("Button: wipe the glass", { max: 40 }),
    wipeHint: text("Hint: wipe the glass", { max: 80 }),
    wipeDone: text("Status: glass is clear (screen readers)", { max: 80 }),
  }),
  manifesto: section("Manifesto", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Statement"),
    body: text("Body", { multiline: true }),
    triad: list("Three words", text("Word", { max: 30 }), 3),
  }),
  audiences: section("Home / business entry paths", {
    eyebrow: text("Eyebrow", { max: 40 }),
    home: section("Home", {
      label: text("Label", { max: 30 }),
      title: text("Title"),
      body: text("Body", { multiline: true }),
      examples: list("Examples", text("Example", { max: 60 }), 6),
      photoAlt: text("Photo alt"),
    }),
    business: section("Business", {
      label: text("Label", { max: 30 }),
      title: text("Title"),
      body: text("Body", { multiline: true }),
      examples: list("Examples", text("Example", { max: 60 }), 6),
      photoAlt: text("Photo alt"),
    }),
  }),
  why: section("Why us", {
    eyebrow: text("Eyebrow", { max: 40 }),
    items: list("Points", text("Point"), 8),
  }),
  eco: section("Environment statement", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Statement"),
    body: text("Body", { multiline: true }),
  }),
  faq: section("FAQ", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    intro: text("Intro", { multiline: true }),
    items: list(
      "Questions",
      section("Question", { q: text("Question"), a: text("Answer", { multiline: true }) }),
      10,
    ),
  }),
  cta: section("Final call to action", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    body: text("Body", { multiline: true }),
    promise: text("Promise line"),
  }),
  notFound: section("404 page", {
    metaTitle: text("Meta title", { max: 70 }),
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    body: text("Body", { multiline: true }),
    home: text("Button: home", { max: 40 }),
  }),
  footer: section("Footer", {
    blurb: text("Blurb", { multiline: true }),
    servicesHeading: text("Heading: services", { max: 40 }),
    contactHeading: text("Heading: contact", { max: 40 }),
    copyright: text("Copyright"),
    terms: text("Link: terms", { max: 40 }),
    privacy: text("Link: privacy policy", { max: 40 }),
  }),
};

type Defaults = z.input<z.ZodObject<typeof coreShape>>;

export const coreDefaults: Defaults = {
  meta: {
    title: "V-SERVIS d.o.o. | Čiščenje domov in poslovnih prostorov",
    description:
      "Profesionalni čistilni servis iz Maribora od leta 2014. Redno, generalno in poselitveno čiščenje za domove in podjetja. Brezplačna ponudba v 24 urah.",
  },
  brand: {
    name: "V-SERVIS d.o.o.",
    logoAlt: "V-SERVIS d.o.o., za čistočo poskrbi",
    descriptor: "Profesionalni čistilni servis",
    since: "Od leta 2014",
  },
  nav: {
    blog: "Blog",
    home: "V-SERVIS d.o.o., začetna stran",
    mainNav: "Glavna navigacija",
    skip: "Preskoči na vsebino",
    backToTop: "Nazaj na vrh",
    breadcrumbHome: "Domov",
  },
  contact: {
    company: "V-SERVIS d.o.o.",
    street: "Jadranska cesta 27",
    city: "2000 Maribor",
    phoneDisplay: "+386 31 513 697",
    phoneTel: "+38631513697",
    email: "info@v-servis.si",
    callButton: "Pokliči 031 513 697",
  },
  hero: {
    eyebrow: "Profesionalni čistilni servis",
    title: { before: "Brez lis ", em: "in sledi." },
    sub: "Čistimo domove in poslovne prostore tako natančno, da opazite svetlobo, ne čiščenja. Z vami od leta 2014.",
    cta: "Brezplačna ponudba v 24 urah",
    photo: { src: "", alt: "Steklena pisarna, v kateri se svetloba odbija od gladkih tal" },
    caption: "Čist prostor se pozna po tem, česar ne vidite.",
    wipeButton: "Obriši steklo",
    wipeHint: "Podrsajte po steklu.",
    wipeDone: "Steklo je čisto.",
  },
  manifesto: {
    eyebrow: "Pristop",
    title: { before: "Delamo tiho, natančno in ", em: "tako, kot smo se dogovorili." },
    body: "Vsak prostor ima svoje posebnosti, zato ne delamo po istem vzorcu za vse. Najprej prisluhnemo, nato predlagamo rešitev in delo opravimo, kot je dogovorjeno. Ko pridemo v vaš dom ali delovni prostor, sta diskretnost in spoštljiv odnos samoumevna.",
    triad: ["Natančnost.", "Zanesljivost.", "Diskretnost."],
  },
  audiences: {
    eyebrow: "Za koga delamo",
    home: {
      label: "Za dom",
      title: "Dom, v katerem se lahko izdihnete.",
      body: "Redno vzdrževanje, temeljita ureditev pred pomembnim dogodkom ali čist začetek po selitvi in prenovi. Vi se odločite, koliko pomoči potrebujete.",
      examples: ["Stanovanja in hiše", "Selitev", "Po prenovi", "Generalno čiščenje"],
      photoAlt: "Sončna dnevna soba z lesenimi tlemi",
    },
    business: {
      label: "Za podjetja",
      title: "Prostor, ki naredi vtis, še preden spregovorite.",
      body: "Pisarne, trgovine, ambulante in saloni. Vaše stranke vstopijo v čisto in urejeno okolje, vi pa se ukvarjate s svojim delom.",
      examples: ["Pisarne", "Trgovine", "Ambulante", "Saloni", "Okna in izložbe"],
      photoAlt: "Dolg, svetel pisarniški hodnik s čistimi tlemi",
    },
  },
  why: {
    eyebrow: "Zakaj mi",
    items: [
      "Zanesljivost, na katero se lahko oprete",
      "Natančnost in dosleden standard kakovosti",
      "Osebni pristop in prilagoditev vašim potrebam",
      "Varna, okolju prijazna sredstva",
      "Prilagodljivi termini in različne vrste čiščenja",
      "Poudarek na zaupanju in dolgoročnem sodelovanju",
    ],
  },
  eco: {
    eyebrow: "Sredstva",
    title: { before: "Čistila, varna za ljudi ", em: "in okolje." },
    body: "Pri delu uporabljamo izdelke, ki so prijazni do okolja ter varni za naše stranke in zaposlene. Želimo čist prostor, zdrave ljudi in neonesnaženo okolje.",
  },
  faq: {
    eyebrow: "Vprašanja",
    title: { before: "Pogosta vprašanja ", em: "pred ponudbo." },
    intro: "Česa tu ne najdete, nam preprosto napišite ali nas pokličite.",
    items: [
      {
        q: "Kako hitro dobim ponudbo?",
        a: "Ponudba je brezplačna in jo pripravimo v 24 urah po prejetem povpraševanju.",
      },
      {
        q: "Ali opravljate enkratna ali redna čiščenja?",
        a: "Oboje. Nekateri naročniki potrebujejo enkratni poseg, na primer generalno čiščenje ali čiščenje po prenovi, drugi redno vzdrževanje. Pogostost dogovorimo skupaj.",
      },
      {
        q: "Lahko izberem termin, ki mi ustreza?",
        a: "Termine prilagajamo vam. Točen termin dogovorimo ob ponudbi, glede na prostor in obseg dela.",
      },
      {
        q: "Čistite domove ali poslovne prostore?",
        a: "Oboje: stanovanja in hiše ter pisarne, trgovine, ambulante, salone in druge poslovne prostore.",
      },
      {
        q: "Ali čistite tudi po prenovi ali manjših gradbenih delih?",
        a: "Da. Odstranimo gradbeni prah in umazanijo po obnovi ali manjših delih. Obseg dela določimo v ponudbi, glede na stanje prostora.",
      },
      {
        q: "Ali čistite ob selitvi?",
        a: "Da, pred vselitvijo ali po izselitvi, da novi začetek ni obremenjen s čiščenjem. Obseg in termin določimo v ponudbi.",
      },
      {
        q: "Koliko stane čiščenje?",
        a: "Cena je odvisna od prostora, obsega dela in pogostosti, zato jo določimo v ponudbi. Ponudba je brezplačna in vas k ničemur ne zavezuje.",
      },
      {
        q: "Kakšna sredstva uporabljate?",
        a: "Izdelke, ki so prijazni do okolja ter varni za stranke in zaposlene.",
      },
    ],
  },
  cta: {
    eyebrow: "Ponudba",
    title: { before: "Povejte nam, kaj potrebujete. ", em: "Ostalo uredimo mi." },
    body: "Pokličite ali nam pišite. Pripravimo brezplačno ponudbo, prilagojeno vašim potrebam.",
    promise: "Odgovorimo v 24 urah.",
  },
  notFound: {
    metaTitle: "Strani ni mogoče najti | V-SERVIS d.o.o.",
    eyebrow: "Napaka 404",
    title: { before: "Te strani ni. ", em: "Brez sledi." },
    body: "Povezava je morda napačna ali pa je stran premaknjena. Začnite na začetni strani ali nas pokličite.",
    home: "Na začetno stran",
  },
  footer: {
    blurb: "Profesionalni čistilni servis za domove in poslovne prostore. Čiščenje, na katero se lahko zanesete.",
    servicesHeading: "Storitve",
    contactHeading: "Kontakt",
    copyright: "© V-SERVIS d.o.o.",
    terms: "Splošni pogoji",
    privacy: "Politika zasebnosti",
  },
};
