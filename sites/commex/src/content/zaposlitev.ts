import { list, section, text } from "@spletne/content";

export const zaposlitevShape = {
  zaposlitev: section("Employment", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: text("Heading", { max: 60 }),
    text: text("Text", { multiline: true, max: 260 }),
    roles: list(
      "Open roles",
      section("Role", { name: text("Name", { max: 40 }), text: text("Description", { max: 60 }) }),
      4,
    ),
    phoneDisplay: text("HR phone (display)", { max: 24 }),
    phoneTel: text("HR phone (tel: digits)", { max: 20 }),
    callLabel: text("Button: call", { max: 40 }),
    writeLabel: text("Button: write", { max: 30 }),
    mailSubject: text("E-mail subject", { max: 60 }),
  }),
};

export const zaposlitevDefaults = {
  zaposlitev: {
    eyebrow: "Zaposlitev",
    title: "Iščemo čistilce in čistilke",
    text: "Zaposlimo več čistilcev objektov za delo na terenu in več čistilk za popoldansko čiščenje poslovnih prostorov. Za več informacij pokličite kadrovsko službo ali nam pišite.",
    roles: [
      { name: "Čistilec objektov", text: "delo na terenu" },
      { name: "Čistilka", text: "popoldansko čiščenje poslovnih prostorov" },
    ],
    phoneDisplay: "07 39 33 111",
    phoneTel: "+38673933111",
    callLabel: "Pokličite kadrovsko službo",
    writeLabel: "Pišite nam",
    mailSubject: "Zaposlitev",
  },
};
