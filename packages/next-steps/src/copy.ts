import { MAX_FILES, MAX_TOTAL_MB } from "./files";

/**
 * ALL client-facing text of the "next steps" block lives in this file. It is the same on every preview (a fixed section
 * of ours, not part of the client's design), so it lives here and not in a site's editable `content.ts`.
 * Slovenian, formal "vi". To change a text, change the string below; keep the `${...}` parts (amounts, limits) as they
 * are, so the numbers stay the same everywhere they appear.
 *
 * Offer: 59 EUR to finish the design now, 200 EUR before installation = 259 EUR in total.
 */
export const FIRST_PAYMENT_EUR = 59;
export const FINAL_PAYMENT_EUR = 200;
/** Added to the second payment when the client does not let us show their site as a reference (order confirmation on spletne.com). */
export const REFERENCE_SURCHARGE_EUR = 25;
/** After the client presses Delete, access ends at once and everything is removed (by hand) within this many hours. */
export const DELETE_WITHIN_HOURS = 24;
export const STUDIO_EMAIL = "info@spletne.com";
export const STUDIO_SITE = "https://spletne.com";

/** Short badge text: "še 1 dan", "še 2 dni", "še 6 dni" (after "še" the noun is "dan" for 1 and "dni" otherwise). */
export function daysBadge(days: number): string {
  if (days <= 0) return "danes poteče";
  if (days === 1) return "še 1 dan";
  if (days === 2) return "še 2 dni";
  return `še ${days} dni`;
}

/** Inside the sentence "Vaše geslo velja …". */
export function daysPhrase(days: number): string {
  if (days <= 0) return "samo še danes";
  if (days === 1) return "še 1 dan";
  return `še ${days} dni`;
}

export const copy = {
  label: "Kako naprej?",
  title: { before: "Vaša stran je pripravljena" },
  lead: "Pri pripravi predloge smo izhajali iz vaše obstoječe spletne strani. Predogled je dostopen samo vam prek osebnega gesla in vas k ničemur ne zavezuje. Če vam je všeč, jo skupaj dokončamo. Če ne, jo izbrišemo.",
  stepsLabel: "Če vam je všeč",
  sectionAria: "Naslednji koraki za vaš predogled",
  badgeAria: "Preostali čas predogleda",

  delete: {
    access: "Če smo zgrešili",
    body: (days: number | null) =>
      `${days === null ? "Vaše geslo je časovno omejeno." : `Vaše geslo velja ${daysPhrase(days)}.`} Po izteku bo spletna stran samodejno in trajno izbrisana. Vse fotografije, logotipi, besedila in drugi podatki bodo nepovratno odstranjeni. Vaših podatkov ne hranimo.`,
    hint: "Ne želite nadaljevati? Stran lahko izbrišete tudi takoj preko gumba na desni strani.",
    button: "Izbriši spletno stran",
    sent: `Prejeli smo vašo zahtevo za izbris. Stran in vaše podatke bomo trajno odstranili v roku ${DELETE_WITHIN_HOURS} ur. Hvala.`,
    dialog: {
      title: "Izbris spletne strani",
      intro: `Stran in vaše podatke bomo trajno odstranili v roku ${DELETE_WITHIN_HOURS} ur. Dotlej si lahko še premislite in vašo stran še obnovimo, kasneje to ne bo več mogoče.`,
      submit: "Pošlji zahtevo za izbris",
      cancel: "Prekliči",
      pending: "Pošiljam …",
    },
  },

  reserve: {
    steps: [
      { title: `Dokončno oblikovanje spletne strani - ${FIRST_PAYMENT_EUR} €`, text: "Skupaj dokončamo dizajn. Sporočite spremembe, dodajte slike, besedila, predloge. Posodobljen predogled vam pošljemo v dveh dneh." },
      {
        title: `Izdelava spletne strani in predaja - ${FINAL_PAYMENT_EUR} €`,
        text: "Spletno stran dokončamo, objavimo in povežemo z vašo domeno.",
        // Shown under step 2's text, as part of that step.
        included: { title: "Vključeno:", text: "Do 6 vsebinskih sklopov, prilagoditev vsem napravam, kontaktni obrazec ali gumb za klic, povezave do družbenih omrežij, osnovni SEO, namestitev na domeno. Domena in gostovanje nista vključena." },
      },
    ],
    button: `Dokončajmo oblikovanje`,
    sent: `Hvala. Vaše vsebine smo prejeli. Pregledali jih bomo in vam bomo tekom dneva poslali povezavo za naročilo (${FIRST_PAYMENT_EUR} €) ter vas obvestili o nadaljnjih korakih.`,
    next: {
      title: "Spremembe, fotografije, besedila",
      text: "Vse, kar želite spremeniti ali dodati, nam pošljite prek obrazca na naši spletni strani.",
      link: "Odpri obrazec",
    },
    dialog: {
      title: "Oblikovanje strani",
      intro: `Vsebine bomo pregledali in vam poslali povezavo za naročilo (${FIRST_PAYMENT_EUR} €) ter vas obvestili o nadaljnjih korakih.`,
      nameLabel: "Ime in priimek",
      emailLabel: "E-naslov",
      phoneLabel: "Telefon (neobvezno)",
      messageLabel: "Vaše želje (neobvezno)",
      messagePlaceholder: "Npr. spremembe besedil, barv, želene fotografije …",
      filesLabel: "Priponke (neobvezno)",
      filesPick: "izberite",
      filesHint: { before: "Povlecite datoteke sem ali ", after: `. Logotip, fotografije, besedila. Do ${MAX_FILES} datotek, skupaj ${MAX_TOTAL_MB} MB; fotografije pred pošiljanjem samodejno pomanjšamo.` },
      filesLarger: `Večje datoteke nam lahko pošljete na ${STUDIO_EMAIL}.`,
      filesRemove: (name: string) => `Odstrani ${name}`,
      filesPreparing: "Pripravljam priponke …",
      submit: "Pošlji",
      cancel: "Prekliči",
      pending: "Pošiljam …",
    },
  },

  common: {
    close: "Zapri",
    charsLeft: (n: number) => `Še ${n} znakov`,
    errors: {
      generic: "Zahteve ni bilo mogoče poslati. Poskusite znova ali nam pišite po e-pošti.",
      limited: "Poslali ste preveč zahtev. Poskusite znova kasneje.",
      name: "Vpišite ime.",
      email: "Vpišite veljaven e-naslov.",
      filesCount: `Pošljete lahko največ ${MAX_FILES} datotek.`,
      filesTotal: `Priponke skupaj ne smejo presegati ${MAX_TOTAL_MB} MB.`,
      filesType: "Dovoljene so slike (PNG, JPG, WebP, GIF, SVG), PDF in Word.",
    },
    already: "Zahtevo smo že prejeli. Pišite nam, če želite kaj dodati.",
    contact: "Vprašanja? Pišite nam na",
    more: { text: "Več informacij o postopku, cenah in pogostih vprašanjih najdete na ", link: "spletne.com" },
  },
} as const;
