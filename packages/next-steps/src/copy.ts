/**
 * ALL client-facing text of the "next steps" block lives in this file. The block is the same on every preview (a fixed
 * section of ours, not part of the client's design), so it is edited here (in the repo / on GitHub) and not in a site's
 * editable texts. Slovenian, formal "vi". To change a text, change the string below; amounts and the preview length
 * are constants so they stay consistent everywhere they appear.
 *
 * Offer: 59 EUR first payment (the client's changes), 200 EUR when they confirm the final look = 259 EUR in total.
 */
export const FIRST_PAYMENT_EUR = 59;
export const FINAL_PAYMENT_EUR = 200;
export const TOTAL_EUR = FIRST_PAYMENT_EUR + FINAL_PAYMENT_EUR;
/** After the client presses Delete, access ends at once and everything is removed by hand within this many hours. */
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

/** After "po": "po 1 dnevu", "po 6 dneh". `null` (length unknown, control plane unreachable) falls back to a general phrase. */
export function afterDays(days: number | null): string {
  if (days === null) return "po izteku predogleda";
  return days === 1 ? "po 1 dnevu" : `po ${days} dneh`;
}

const eur = (n: number): string => `${n} €`;

export const copy = {
  // ---- 1. Header: label, headline, intro ----
  label: "Zasebni predogled",
  title: { before: "Vaša nova spletna stran je ", em: "že tukaj!" },
  intro: [
    "Za vaše podjetje smo pripravili brezplačen predogled nove spletne strani. Na podlagi vaše obstoječe predstavitve smo zasnovali sodobnejšo podobo, ki vašo ponudbo predstavi pregledno, privlačno in profesionalno.",
    "Predogled je zaseben, viden samo vam in vas k ničemur ne zavezuje.",
    "Poglejte, kakšen vtis bi vaše podjetje lahko naredilo na spletu.",
  ],
  sectionAria: "Naslednji koraki za vaš predogled",
  badgeAria: "Preostali čas predogleda",

  // ---- 2. Offer ----
  offer: {
    label: "2. Ponudba",
    steps: [
      {
        title: `Po vaših željah · ${eur(FIRST_PAYMENT_EUR)}`,
        text: "Pošljite nam fotografije, besedila, logotip in želene spremembe. Stran prilagodimo vašemu podjetju in ponudbi. Dopolnjen predogled prejmete v dveh delovnih dneh.",
      },
      {
        title: `Vaša stran zaživi · še ${eur(FINAL_PAYMENT_EUR)}`,
        text: "Ko potrdite končno podobo, jo v treh delovnih dneh namestimo na vašo domeno.",
      },
    ],
    total: { label: "Skupaj", value: eur(TOTAL_EUR) },
    includedLabel: "Vključeno:",
    included: [
      "Do 6 vsebinskih sklopov",
      "Prilagoditev vsem napravam",
      "Kontaktni obrazec ali gumb za klic",
      "Povezave do družbenih omrežij",
      "Osnovni SEO",
      "Pravne strani",
      "Namestitev",
    ],
    excluded: "Domena in gostovanje nista vključena.",
    /** The button opens the order form on spletne.com; after sending, the client pays the first part. */
    button: `Naroči po svojih željah (${eur(FIRST_PAYMENT_EUR)})`,
  },

  // ---- 3. Delete ----
  exit: {
    label: "3. Izbris",
    title: "Se niste odločili? Brez skrbi.",
    /** `previewDays`: the length of a preview as reported by the control plane. */
    body: (previewDays: number | null) =>
      `Predogled je brezplačen in brez obveznosti. Če naročila ne oddate, bomo ${afterDays(previewDays)} trajno izbrisali predogled, skupaj z vsemi fotografijami, besedili in logotipi, ki smo jih uporabili. Stran ne bo več dostopna, teh vsebin pa ne bomo več hranili.`,
    hint: "Želite izbrisati predogled že zdaj? Z enim klikom bomo odstranili stran in vse navedene vsebine. Izbris je brezplačen in vam ne povzroči nobenih stroškov.",
    button: "Izbriši predogled zdaj",
    /** Shown after deleting; stays until the client closes it. Slovenian first, then English. */
    done: {
      sl: `Vaša spletna stran je bila umaknjena. V naslednjih ${DELETE_WITHIN_HOURS} urah bo dokončno izbrisana skupaj z vsemi vašimi podatki, fotografijami, logotipom in vsebino. Vaših podatkov ne hranimo.`,
      en: `Your website has been taken offline. It will be permanently deleted within the next ${DELETE_WITHIN_HOURS} hours, including all your data, photos, logo and content. We do not retain any of your data.`,
    },
    dialog: {
      title: "Izbris predogleda",
      intro: `Stran takoj preneha biti dostopna, geslo preneha veljati, vse vaše podatke (fotografije, logotipe, besedila) pa trajno izbrišemo v ${DELETE_WITHIN_HOURS} urah. Izbris je brezplačen.`,
      reasonLabel: "Zakaj stran ni po vašem okusu? (neobvezno)",
      reasonHint: "Vaše mnenje nam pomaga, da naslednjič naredimo bolje.",
      reasonPlaceholder: "Npr. barve, slog, besedila …",
      submit: "Izbriši predogled",
      cancel: "Prekliči",
      pending: "Brišem …",
    },
  },

  common: {
    close: "Zapri",
    charsLeft: (n: number) => `Še ${n} znakov`,
    errors: {
      generic: "Zahteve ni bilo mogoče poslati. Poskusite znova ali nam pišite.",
      limited: "Poslali ste preveč zahtev. Poskusite znova čez nekaj časa.",
    },
    contact: "Vprašanja? Pišite nam na",
    more: { text: "Več informacij o postopku, cenah in pogostih vprašanjih najdete na ", link: "spletne.com" },
  },
} as const;
