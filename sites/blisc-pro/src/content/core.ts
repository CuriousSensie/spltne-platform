import type { z } from "zod";
import { section, text } from "@spletne/content";

/** Editable text for the shared chrome: meta, brand, navigation, contact details, footer, 404. */
export const coreShape = {
  meta: section("Search engines & browser tab", {
    title: text("Tab title", { max: 70 }),
    description: text("Description", { multiline: true, max: 200 }),
  }),
  brand: section("Brand", {
    name: text("Brand name (logo and hero wordmark)", { max: 20 }),
    pro: text("Logo suffix", { max: 10 }),
    logoAlt: text("Logo alt text (SVG lock-up)", { max: 80 }),
    logoCardAlt: text("Logo alt text (PNG seal in the contact band)", { max: 80 }),
    since: text("Founding line, shown only if filled. Pending client confirmation. Ready text: Čistimo od leta 2008.", { max: 60 }),
  }),
  nav: section("Navigation & chrome", {
    skip: text("Skip to content", { max: 40 }),
    main: text("Main navigation aria-label", { max: 40 }),
    menu: text("Mobile menu button text", { max: 20 }),
    menuOpen: text("Open menu label", { max: 40 }),
    menuClose: text("Close menu label", { max: 40 }),
    menuPanel: text("Mobile menu panel aria-label", { max: 40 }),
    home: text("Logo link aria-label", { max: 60 }),
    services: text("Link: services", { max: 30 }),
    company: text("Link: company", { max: 30 }),
    process: text("Link: process", { max: 30 }),
    faq: text("Link: questions", { max: 30 }),
    contact: text("Link: contact", { max: 30 }),
    inquiry: text("Button: inquiry", { max: 30 }),
    callShort: text("Mobile bar: call", { max: 30 }),
    quickBar: text("Mobile bar aria-label", { max: 40 }),
    backToTop: text("Back to top", { max: 30 }),
    newTab: text("Screen-reader hint for links that open a new tab", { max: 40 }),
  }),
  contact: section("Contact details (used everywhere; the inquiry e-mail goes to this address)", {
    company: text("Registered name", { max: 80 }),
    street: text("Street (confirm with client)", { max: 60 }),
    city: text("Postcode and city", { max: 60 }),
    phoneDisplay: text("Phone (display)", { max: 30 }),
    phoneTel: text("Phone (tel: digits only)", { max: 20 }),
    email: text("E-mail (display and inquiry recipient; confirm with client)", { max: 80 }),
    facebookUrl: text("Facebook page URL", { max: 200 }),
    facebookLabel: text("Facebook link text", { max: 30 }),
    labelPhone: text("Label: phone", { max: 30 }),
    labelEmail: text("Label: e-mail", { max: 30 }),
    labelAddress: text("Label: address", { max: 30 }),
    labelSocial: text("Label: social networks", { max: 30 }),
    callButton: text("Call button text (the number is appended)", { max: 30 }),
  }),
  footer: section("Footer", {
    blurb: text("Short description", { multiline: true, max: 120 }),
    copyright: text("Copyright line (update each January)", { max: 80 }),
  }),
  notFound: section("404 page", {
    title: text("Heading", { max: 60 }),
    body: text("Body", { multiline: true, max: 160 }),
    link: text("Link text", { max: 40 }),
  }),
};

type Defaults = z.input<z.ZodObject<typeof coreShape>>;

export const coreDefaults: Defaults = {
  meta: {
    title: "Blišč Pro – čistilni servis za poslovne prostore in domove",
    description:
      "Čistilni servis Blišč Pro: redno in generalno čiščenje poslovnih prostorov, stanovanj in skupnih prostorov stavb, oken in talnih oblog. Pokličite 041 205 696.",
  },
  brand: {
    name: "Blišč",
    pro: "PRO",
    logoAlt: "Blišč Pro, čistilni servis",
    logoCardAlt: "Logotip: Čistilni servis Blišč Pro",
    since: "",
  },
  nav: {
    skip: "Preskoči na vsebino",
    main: "Glavna navigacija",
    menu: "Meni",
    menuOpen: "Odpri meni",
    menuClose: "Zapri meni",
    menuPanel: "Meni",
    home: "Blišč Pro, na začetek",
    services: "Storitve",
    company: "Podjetje",
    process: "Sodelovanje",
    faq: "Vprašanja",
    contact: "Kontakt",
    inquiry: "Povpraševanje",
    callShort: "Pokličite",
    quickBar: "Hitra dejanja",
    backToTop: "Na vrh",
    newTab: "(odpre se v novem zavihku)",
  },
  contact: {
    company: "Čistilni servis Blišč Pro, Irenca De Gaia s.p.",
    street: "Šinkov Turn 35C",
    city: "1217 Vodice",
    phoneDisplay: "041 205 696",
    phoneTel: "+38641205696",
    email: "blisc1@gmail.com",
    facebookUrl: "https://www.facebook.com/profile.php?id=61559038740882",
    facebookLabel: "Facebook",
    labelPhone: "Telefon",
    labelEmail: "E-pošta",
    labelAddress: "Naslov",
    labelSocial: "Družbena omrežja",
    callButton: "Pokličite",
  },
  footer: {
    blurb: "Čistilni servis za poslovne prostore, stanovanja in skupne prostore stavb.",
    copyright: "© 2026 Čistilni servis Blišč Pro",
  },
  notFound: {
    title: "Te strani ni.",
    body: "Vrnite se na začetek ali nas pokličite.",
    link: "Na začetek",
  },
};
