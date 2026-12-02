import { list, section, text } from "@spletne/content";

export const kontaktShape = {
  kontakt: section("Contact section", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: text("Heading", { max: 60 }),
    lead: text("Lead", { multiline: true, max: 200 }),
  }),
  contactForm: section("Enquiry form (opens the visitor's e-mail program, posts nothing)", {
    nameLabel: text("Label: name", { max: 40 }),
    companyLabel: text("Label: company", { max: 40 }),
    phoneLabel: text("Label: phone", { max: 30 }),
    emailLabel: text("Label: e-mail", { max: 30 }),
    serviceLabel: text("Label: service", { max: 40 }),
    services: list("Services", text("Service", { max: 40 }), 8),
    messageLabel: text("Label: message", { max: 40 }),
    required: text("Word: required", { max: 20 }),
    submit: text("Button", { max: 30 }),
    hint: text("Hint under the button", { multiline: true, max: 160 }),
    errorName: text("Error: name", { max: 60 }),
    errorMessage: text("Error: message", { max: 60 }),
    errorContact: text("Error: phone or e-mail", { max: 90 }),
    mailSubject: text("E-mail subject", { max: 60 }),
    mailSubjectEquipment: text("E-mail subject (equipment)", { max: 60 }),
  }),
};

export const kontaktDefaults = {
  kontakt: {
    eyebrow: "Kontakt",
    title: "Povprašajte nas",
    lead: "Opišite prostor in kaj potrebujete. Odgovorimo vam po telefonu ali e-pošti.",
  },
  contactForm: {
    nameLabel: "Ime in priimek",
    companyLabel: "Podjetje ali ustanova",
    phoneLabel: "Telefon",
    emailLabel: "E-pošta",
    serviceLabel: "Kaj potrebujete",
    services: ["Čiščenje prostorov", "Tla in kamen", "Višinska dela", "Oprema in svetovanje", "Drugo"],
    messageLabel: "Sporočilo",
    required: "obvezno polje",
    submit: "Pripravi e-pošto",
    hint: "Obrazec odpre vaš e-poštni program z izpolnjenim sporočilom. Podatkov ne pošiljamo nikamor.",
    errorName: "Vpišite ime in priimek.",
    errorMessage: "Vpišite sporočilo.",
    errorContact: "Vpišite telefon ali e-pošto, da vas lahko pokličemo.",
    mailSubject: "Povpraševanje s spletne strani",
    mailSubjectEquipment: "Povpraševanje: oprema",
  },
};
