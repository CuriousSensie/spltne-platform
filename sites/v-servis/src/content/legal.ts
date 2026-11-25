import type { z } from "zod";
import { list, section, text, title } from "@spletne/content";

const legalSection = section("Section", {
  heading: text("Heading"),
  paragraphs: list("Paragraphs", text("Paragraph", { multiline: true }), 6),
});

const legalPage = (label: string) =>
  section(label, {
    metaTitle: text("Meta title", { max: 70 }),
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    intro: text("Intro", { multiline: true }),
    sections: list("Sections", legalSection, 14),
  });

export const legalShape = {
  terms: legalPage("Terms of use"),
  privacy: legalPage("Privacy and cookies"),
};

type Defaults = z.input<z.ZodObject<typeof legalShape>>;

export const legalDefaults: Defaults = {
  terms: {
    metaTitle: "Splošni pogoji uporabe | V-SERVIS d.o.o.",
    eyebrow: "Pravno",
    title: { before: "Splošni pogoji ", em: "uporabe." },
    intro:
      "Ti pogoji urejajo uporabo spletnega mesta podjetja V-SERVIS d.o.o., Jadranska cesta 27, 2000 Maribor. Z uporabo spletnega mesta se z njimi strinjate.",
    sections: [
      {
        heading: "1. Namen spletnega mesta",
        paragraphs: [
          "Spletno mesto predstavlja storitve čiščenja podjetja V-SERVIS d.o.o. in omogoča, da nas kontaktirate ter zahtevate brezplačno ponudbo. Vsebina je informativne narave in ne pomeni zavezujoče ponudbe.",
        ],
      },
      {
        heading: "2. Ponudba in sklenitev dogovora",
        paragraphs: [
          "Zavezujoč dogovor o storitvi nastane šele, ko se obe strani strinjata s pisno ponudbo ali drugim potrjenim dogovorom o obsegu, terminu in ceni dela. Povpraševanje prek spletnega mesta k ničemur ne zavezuje.",
        ],
      },
      {
        heading: "3. Avtorske pravice",
        paragraphs: [
          "Besedila, fotografije, logotip in druge vsebine na spletnem mestu so last podjetja V-SERVIS d.o.o. ali se uporabljajo z dovoljenjem imetnikov pravic. Kopiranje, objavljanje ali drugačna uporaba brez našega pisnega soglasja ni dovoljena.",
        ],
      },
      {
        heading: "4. Omejitev odgovornosti",
        paragraphs: [
          "Vsebino spletnega mesta skrbno pripravljamo, vendar ne jamčimo, da je vedno popolna ali brez napak. Podjetje ne odgovarja za škodo, ki bi nastala zaradi uporabe informacij na spletnem mestu ali zaradi začasne nedostopnosti spletnega mesta.",
        ],
      },
      {
        heading: "5. Povezave na druge strani",
        paragraphs: [
          "Spletno mesto lahko vsebuje povezave na zunanje strani. Za njihovo vsebino in zasebnost ne odgovarjamo.",
        ],
      },
      {
        heading: "6. Spremembe pogojev",
        paragraphs: [
          "Pogoje lahko kadar koli spremenimo. Veljavna različica je tista, objavljena na tej strani.",
        ],
      },
      {
        heading: "7. Veljavno pravo",
        paragraphs: [
          "Za uporabo spletnega mesta velja pravo Republike Slovenije. Morebitne spore rešujemo sporazumno, sicer je pristojno sodišče v Mariboru.",
        ],
      },
      {
        heading: "8. Kontakt",
        paragraphs: ["Vprašanja glede teh pogojev nam lahko pošljete na info@v-servis.si."],
      },
    ],
  },
  privacy: {
    metaTitle: "Politika zasebnosti in piškotki | V-SERVIS d.o.o.",
    eyebrow: "Pravno",
    title: { before: "Politika zasebnosti ", em: "in piškotki." },
    intro:
      "Zasebnost spoštujemo. Tu je pojasnjeno, katere osebne podatke obdelujemo, zakaj in kakšne pravice imate v skladu s Splošno uredbo o varstvu podatkov (GDPR) in veljavno slovensko zakonodajo.",
    sections: [
      {
        heading: "1. Upravljavec podatkov",
        paragraphs: [
          "Upravljavec je V-SERVIS d.o.o., Jadranska cesta 27, 2000 Maribor. E-pošta: info@v-servis.si. Telefon: +386 31 513 697.",
        ],
      },
      {
        heading: "2. Kateri podatki in zakaj",
        paragraphs: [
          "Ko pošljete povpraševanje, obdelujemo podatke, ki nam jih sami posredujete: ime in priimek, e-poštni naslov, telefonsko številko (neobvezno), sporočilo ter podatke o želeni storitvi in prostoru. Podatke uporabljamo samo za to, da vam odgovorimo in pripravimo ponudbo.",
        ],
      },
      {
        heading: "3. Pravna podlaga",
        paragraphs: [
          "Podatke obdelujemo na podlagi vašega soglasja in ker je obdelava potrebna za izvedbo ukrepov na vašo zahtevo pred sklenitvijo dogovora (člen 6(1)(a) in (b) GDPR).",
        ],
      },
      {
        heading: "4. Hramba",
        paragraphs: [
          "Podatke hranimo toliko časa, kolikor je potrebno za obravnavo povpraševanja in izpolnitev dogovora, oziroma kolikor zahteva zakon.",
        ],
      },
      {
        heading: "5. Posredovanje drugim",
        paragraphs: [
          "Podatkov ne prodajamo. Posredujemo jih lahko le izvajalcem, ki za nas opravljajo storitve (na primer e-poštni ponudnik), in organom, če to zahteva zakon.",
        ],
      },
      {
        heading: "6. Vaše pravice",
        paragraphs: [
          "Imate pravico do dostopa do podatkov, popravka, izbrisa, omejitve obdelave, prenosljivosti in ugovora. Soglasje lahko kadar koli prekličete, ne da bi to vplivalo na zakonitost obdelave pred preklicem. Zahtevo nam pošljite na info@v-servis.si.",
          "Če menite, da obdelava krši vaše pravice, se lahko pritožite pri Informacijskem pooblaščencu Republike Slovenije.",
        ],
      },
      {
        heading: "7. Piškotki",
        paragraphs: [
          "Spletno mesto ne uporablja analitičnih ali oglaševalskih piškotkov. Če bomo v prihodnje uvedli piškotke, ki niso nujni za delovanje, vas bomo o tem obvestili in zaprosili za soglasje.",
        ],
      },
      {
        heading: "8. Spremembe",
        paragraphs: ["To politiko lahko posodobimo. Veljavna različica je vedno objavljena na tej strani."],
      },
    ],
  },
};
