import type { z } from "zod";
import { list, section, text, title } from "@spletne/content";

/** Order matters: item N here is SERVICES[N] in src/lib/site.ts (photo). The services are listed on the home page only. */
export const servicesShape = {
  services: section("Services (home page list)", {
    homeIndexEyebrow: text("Eyebrow", { max: 40 }),
    homeIndexTitle: title("Heading"),
    items: list(
      "Services",
      section("Service", {
        name: text("Name", { max: 60 }),
        short: text("One line"),
      }),
      9,
    ),
  }),
};

type Defaults = z.input<z.ZodObject<typeof servicesShape>>;

export const servicesDefaults: Defaults = {
  services: {
    homeIndexEyebrow: "Storitve",
    homeIndexTitle: { before: "Kar čistimo, ", em: "pustimo brez sledi." },
    items: [
      { name: "Redno (dnevno) čiščenje", short: "Stalna higiena doma in poslovnih prostorov." },
      { name: "Temeljito čiščenje prostorov", short: "Površine, koti in težje dostopna mesta. Opazna osvežitev." },
      { name: "Generalno čiščenje", short: "Popoln reset prostora, ko je čas za celovito ureditev." },
      { name: "Čiščenje ob selitvi", short: "Čist in miren začetek, brez skrbi, kdaj bo čas še za to." },
      { name: "Čiščenje po prenovi", short: "Gradbeni prah in umazanija po obnovi ali manjših delih." },
      { name: "Čiščenje poslovnih prostorov", short: "Pisarne, trgovine, ambulante in saloni. Urejen vtis za stranke." },
      { name: "Globinsko čiščenje po dogovoru", short: "Močno obremenjeni deli prostora, prilagojeno potrebam." },
      { name: "Čiščenje oken in steklenih površin", short: "Okna, izložbe, ogledala in steklo. Brez lis in sledi." },
      { name: "Urejanje okolice", short: "Vhod in okolica objekta. Lepši prvi vtis." },
    ],
  },
};
