import { defineContent, metaSection, section, text } from "@spletne/content";

const detail = (label: string) =>
  section(label, {
    name: text("Heading", { max: 44 }),
    body: text("Description", { multiline: true, max: 240 }),
  });

const zone = (label: string) =>
  section(label, {
    marker: text("Drawing key", { max: 1 }),
    work: detail("Scope"),
  });

export const content = defineContent(
  section("Servokom", {
    searchInfo: metaSection(),
    business: section("Business details", {
      logo: text("Logo description"),
      name: text("Registered name"),
      locality: text("Base"),
      history: text("Registration year and label"),
      street: text("Street"),
      zip: text("Postal code"),
      town: text("Town"),
      phone: text("Displayed number"),
      tel: text("International dialling number"),
      email: text("Email address"),
      skip: text("Skip link"),
      back: text("Back to top"),
    }),
    opening: section("Lead and calls to action", {
      title: text("Headline", { max: 55 }),
      intro: text("Introduction"),
      call: text("Call button"),
      mail: text("Email button"),
    }),
    coating: section("Interactive floor cross-section", {
      title: text("Process heading"),
      alt: text("Machine illustration description"),
      floor: text("Floor label"),
      layers: text("Coatings label"),
      strip: detail("Removal"),
      rinse: detail("Rinsing"),
      protect: detail("Coating"),
      polish: detail("Polishing"),
    }),
    windows: section("Window detail", {
      blinds: detail("Blinds"),
      glazing: detail("Glass"),
      raise: text("Raise blind"),
      lower: text("Lower blind"),
    }),
    factory: section("Production hall illustration", {
      title: text("Heading"),
      ceiling: zone("Ceiling"),
      machinery: zone("Machinery"),
      floors: zone("Floors"),
    }),
    treatments: section("Surface details", {
      title: text("Heading"),
      stone: detail("Stone"),
      timber: detail("Wood"),
      textile: detail("Textile"),
    }),
    library: section("Local work", {
      base: detail("Local introduction"),
      source: detail("Library reference"),
      volume: text("Document title"),
      first: text("First publication year and page"),
      second: text("Second publication year and page"),
    }),
    enquiry: section("Contact slip", {
      prompt: detail("Enquiry"),
      save: text("Download contact"),
    }),
  }),
  {
    searchInfo: {
      title: "Servokom | Čistilni servis iz Žirov",
      description: "Čiščenje in zaščita talnih oblog, čiščenje oken in žaluzij ter vzdrževanje industrijskih tal. Pokličite Servokom v Žireh na 041 459 077.",
    },
    business: {
      logo: "Servokom, čistilni servis",
      name: "Servokom Gluhodedov, čiščenje in servis, d.o.o.",
      locality: "Čistilni servis iz Žirov",
      history: "V registru od leta 2008",
      street: "Ulica Maksima Sedeja 9",
      zip: "4226",
      town: "Žiri",
      phone: "041 459 077",
      tel: "+38641459077",
      email: "info@servokom.si",
      skip: "Preskoči na vsebino",
      back: "Na vrh",
    },
    opening: {
      title: "Očistimo tla in obnovimo zaščito.",
      intro: "Za podjetja in ustanove strojno očistimo tla, odstranimo stari premaz in nanesemo novo zaščito. Poskrbimo tudi za redno čiščenje.",
      call: "Pokličite",
      mail: "Pišite nam",
    },
    coating: {
      title: "Kako obnovimo PVC, linolej in vinifleks?",
      alt: "Ilustracija stroja za poliranje tal nad prerezom linoleja.",
      floor: "Linolej",
      layers: "2–3 sloji zaščite",
      strip: { name: "Odstranjevanje", body: "S strojem odstranimo stari premaz in trdovratno umazanijo." },
      rinse: { name: "Izpiranje", body: "Z mokrim sesalnikom posesamo raztopino in tla izperemo." },
      protect: { name: "Zaščita", body: "Na očiščena tla nanesemo dva do tri sloje zaščitnega sredstva." },
      polish: { name: "Poliranje", body: "Premaz zgladimo in tla strojno spoliramo po postopku High Speed." },
    },
    windows: {
      blinds: {
        name: "Kaj pa žaluzije?",
        body: "Ko naročate čiščenje oken, nam povejte, ali želite očistiti tudi senčila. Žaluzije in lamelne zavese snamemo, očistimo in znova namestimo.",
      },
      glazing: {
        name: "Stekla, okvirji in police",
        body: "Očistimo tudi težje dostopna stekla na višini, steklene fasade in industrijsko steklo kopelit.",
      },
      raise: "Dvignite žaluzijo",
      lower: "Spustite žaluzijo",
    },
    factory: {
      title: "Kaj v hali potrebuje čiščenje?",
      ceiling: {
        marker: "A",
        work: { name: "Svetila in stropi", body: "Očistimo stenske in stropne obloge ter napeljave. Svetila snamemo, očistimo in namestimo nazaj." },
      },
      machinery: {
        marker: "B",
        work: { name: "Stroji in linije", body: "Očistimo stroje in proizvodne linije. Ob naročilu povejte, katere dele linije naj vključimo." },
      },
      floors: {
        marker: "C",
        work: { name: "Industrijska tla", body: "Tla razmastimo in odstranimo trdovratno umazanijo. Za redno strojno vzdrževanje se lahko dogovorimo pogodbeno." },
      },
    },
    treatments: {
      title: "Kako čistimo druge obloge?",
      stone: { name: "Kamen", body: "Granit, marmor in teraco strojno očistimo. Glede na vrsto kamna vam svetujemo pri izbiri med impregnacijo, poliranjem in kristalizacijo." },
      timber: { name: "Parket in laminat", body: "Talne obloge strojno očistimo in premažemo z emulzijo." },
      textile: { name: "Tekstil", body: "Preproge globinsko posesamo in obdelamo madeže. Uporabimo lahko suho peno ali ekstrakcijsko čiščenje. Očistimo tudi oblazinjeno pohištvo." },
    },
    library: {
      base: { name: "Doma v Žireh", body: "Že imate svojo čistilno ekipo? Prevzamemo lahko čiščenje posamezne enote ali le obnovo talnih premazov." },
      source: { name: "Knjižnica v Žireh", body: "Knjižnica Ivana Tavčarja Škofja Loka nas v programih dela za leti 2020 in 2024 navaja kot izvajalca čiščenja v Žireh." },
      volume: "Program dela",
      first: "2020 · str. 16",
      second: "2024 · str. 17",
    },
    enquiry: {
      prompt: { name: "Kaj želite očistiti in kje?", body: "Povejte nam, v katerem kraju je objekt, kako velika je površina in kdaj boste prostor spet potrebovali. Pri tleh nam pomaga tudi podatek o vrsti obloge." },
      save: "Shranite stik",
    },
  },
);

export type Copy = typeof content.defaults;
