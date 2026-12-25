const credit = (title: string, author: string, file: string, licence = "by-sa/3.0") => ({
  title,
  author,
  url: "https://commons.wikimedia.org/wiki/File:" + file,
  license: "CC " + licence.replace("/", " ").toUpperCase(),
  licenseUrl: "https://creativecommons.org/licenses/" + licence + "/",
});

export const content = {
  meta: {
    title: "Župnija Gorje | Svete maše in oznanila",
    description:
      "Urnik svetih maš v Zgornjih Gorjah, oznanila, župnijsko glasilo Gorjanski zvon in stiki z župnijskim uradom.",
  },
  brand: {
    name: "Župnija Gorje",
    welcome: "Dobrodošli pri sv. Juriju v Zgornjih Gorjah.",
    skip: "Preskoči na vsebino",
    home: "Domov",
    directory: "Kazalo",
    top: "Na vrh",
  },
  office: {
    title: "Župnijski urad",
    priest: "Župnik Slavko Judež",
    address: "Zgornje Gorje 45",
    town: "4247 Zgornje Gorje",
    phone: "04 572 53 54",
    tel: "+38645725354",
    email: "judez.slavko@gmail.com",
    map: "Odprite zemljevid",
    intro: "Bi radi naročili sveto mašo ali se dogovorili za pogovor? Pokličite v župnišče ali nam pišite.",
    call: "Pokličite župnika",
  },
  mass: {
    title: "Svete maše",
    note: "Za praznike in spremembe urnika preverite zadnja oznanila.",
    times: [
      { day: "Ob nedeljah", hour: "8.00 in 10.00", place: "Zgornje Gorje" },
      { day: "Ob delavnikih pozimi", hour: "18.00", place: "Zgornje Gorje" },
      { day: "Ob delavnikih poleti", hour: "19.00", place: "Zgornje Gorje" },
      { day: "Nedeljska maša ob sobotah poleti", hour: "19.00", place: "Zgornje Gorje" },
    ],
  },
  notices: {
    title: "Oznanila",
    facebook: "Zadnja oznanila na Facebooku",
    url: "https://www.facebook.com/profile.php?id=100069950395847",
  },
  archive: {
    title: "Gorjanski zvon",
    intro:
      "V župnijskem glasilu najdete razpored svetih maš in oznanila. Tukaj lahko prelistate starejše številke.",
    label: "Arhiv glasila",
    archived: "Arhivska številka",
    pdf: "Odprite PDF",
    source: "Vse številke na župnijski strani",
    url: "https://zupnija-gorje.rkc.si/index.php/content/display/1/arhiv",
    issues: [
      {
        date: "10. marec 2024",
        file: "/zvon/2024-03.pdf",
        cover: { src: "cover", alt: "Naslovnica marčevskega Gorjanskega zvona" },
      },
      {
        date: "7. januar 2024",
        file: "/zvon/2024-01.pdf",
        cover: { src: "january", alt: "Naslovnica januarskega Gorjanskega zvona" },
      },
      {
        date: "10. december 2023",
        file: "/zvon/2023-12.pdf",
        cover: { src: "december", alt: "Naslovnica decembrskega Gorjanskega zvona" },
      },
    ],
  },
  guides: {
    title: "Zakramenti in pogreb",
    help: "Želim …",
    more: "Vsi zakramenti in pogreb",
    baptism: "krstiti otroka",
    wedding: "se poročiti",
    funeral: "urediti pogreb",
    contact: "stopiti v stik",
    items: [
      {
        id: "krst",
        title: "Krst",
        body: "Želite krstiti otroka? Pokličite župnika in se dogovorite za pogovor. Vprašajte ga, kako poteka priprava in kaj naj pripravijo botri.",
      },
      {
        id: "poroka",
        title: "Poroka",
        body: "Ko izbirata datum poroke, se z župnikom pogovorita o izbiri cerkve, pripravi na zakon in dokumentih, ki jih bosta potrebovala.",
      },
      {
        id: "pogreb",
        title: "Cerkveni pogreb",
        body: "Ob izgubi bližnjega vam izrekamo iskreno sožalje. Pokličite župnika, da se skupaj dogovorite o času in poteku slovesa.",
      },
      {
        id: "obisk",
        title: "Obisk bolnika",
        body: "Če si vaš bližnji želi pogovora, obhajila ali bolniškega maziljenja, pokličite župnika in se dogovorite za obisk.",
      },
      {
        id: "spoved",
        title: "Spoved",
        body: "Za sveto spoved se lahko z župnikom osebno dogovorite za čas, ko se boste lahko v miru pogovorili.",
      },
      {
        id: "obhajilo",
        title: "Prvo obhajilo in birma",
        body: "Za datume srečanj, vpis k verouku in pripravo otrok na prvo sveto obhajilo ali birmo se obrnite na župnika.",
      },
    ],
  },
  churches: {
    title: "Naše cerkve",
    hint: "Izberite kraj in spoznajte njegovo cerkev.",
    link: "Več o cerkvi",
    miklavz: {
      village: "Mevkuž",
      title: "Cerkev sv. Miklavža",
      body: "Na baročnem zvoniku preberete letnico 1723. Notranjost cerkve je še starejša.",
      detail: "V ladji in zakristiji so se ohranile gotske freske iz 15. stoletja.",
    },
    jurij: {
      village: "Zgornje Gorje",
      title: "Župnijska cerkev sv. Jurija",
      body: "Najstarejši del cerkve izvira iz časa okoli leta 1400. Za glavnim oltarjem gotsko okno obdajajo podobe štirih apostolov.",
      detail:
        "Freske Petra, Pavla, Janeza in Andreja pripisujejo delavnici Mojstra Bolfganga. Ob koncu 19. stoletja je cerkev poslikal Matija Koželj.",
    },
    ozbolt: {
      village: "Spodnje Gorje",
      title: "Cerkev sv. Ožbolta",
      body: "Prva pisna omemba podružnične cerkve v Spodnjih Gorjah sega v leto 1501.",
      detail: "Njen zavetnik sv. Ožbolt je bil angleški kralj, ki je živel v 7. stoletju.",
    },
  },
  history: {
    title: "Zgodovina župnije",
    hint: "Izberite letnico",
    link: "Vsi mejniki",
    events: [
      {
        date: "1115–1120",
        title: "Prva omemba cerkve",
        body: "Nantwinova listina omenja cerkvico in prvič zapisuje ime naselja Goriach. Natančnega leta ustanovitve župnije ne poznamo.",
        photo: "jurij",
      },
      {
        date: "Okoli 1400",
        title: "Jedro današnje cerkve",
        body: "Iz tega časa izvira najstarejši del župnijske cerkve sv. Jurija v Zgornjih Gorjah.",
        photo: "stgeorge",
      },
      {
        date: "15. stoletje",
        title: "Gotske freske",
        body: "Za glavnim oltarjem sv. Jurija so ohranjene podobe štirih apostolov. Iz istega stoletja so tudi freske v Mevkužu.",
        photo: "miklavz",
      },
      {
        date: "1501",
        title: "Sv. Ožbolt v pisnih virih",
        body: "V pisnih virih se prvič pojavi cerkev sv. Ožbolta v Spodnjih Gorjah.",
        photo: "ozbolt",
      },
      {
        date: "1723",
        title: "Mevkuški zvonik",
        body: "To letnico nosi baročni zvonik podružnične cerkve sv. Miklavža.",
        photo: "miklavz",
      },
      {
        date: "1894–1895",
        title: "Koželjeve poslikave",
        body: "Po prenovi je cerkev sv. Jurija s freskami okrasil kamniški slikar Matija Koželj.",
        photo: "jurij",
      },
      {
        date: "2023",
        title: "Praznovanje 850-letnice",
        body: "Ob župnijskem jubileju smo se lotili celovite obnove cerkve sv. Jurija.",
        photo: "jubilee",
      },
    ],
  },
  life: {
    title: "Življenje v župniji",
    lead: "Bi se radi pridružili pevcem, bralcem ali ministrantom? Oglasite se pri župniku po maši.",
    link: "Skupine in verouk",
    articles: [
      {
        title: "Pri sveti maši",
        body: "Otroci ministrirajo, bralci berejo berila, pevci pa pojejo v otroškem in župnijskem zboru.",
      },
      { title: "Verouk", body: "Za vpis k verouku in urnik posameznih razredov pokličite v župnišče." },
      {
        title: "Oratorij",
        body: "Avgusta 2026 smo v Gorjah gostili otroke iz Gorij, z Bleda in iz Zasipa na skupnem oratoriju.",
      },
    ],
  },
  works: {
    title: "Obnova in darovi",
    lead: "Ob praznovanju 850-letnice župnije smo se lotili obnove cerkve sv. Jurija.",
    link: "Kako lahko pomagam?",
    articles: [
      { title: "Dela ob cerkvi", body: "Obnovili smo podporni zid in uredili drenažo." },
      {
        title: "Dar za obnovo",
        body: "Če bi radi prispevali za obnovo, pokličite župnika ali mu pišite. Povedal vam bo, za katera dela zbiramo darove in kako lahko darujete. Hvala za vsak dar.",
      },
    ],
  },
  photos: {
    hero: { src: "hero", alt: "Pogled na Zgornje Gorje v večernem soncu" },
    jurij: { src: "jurij", alt: "Cerkev sv. Jurija z rdečim zvonikom" },
    miklavz: { src: "miklavz", alt: "Cerkev sv. Miklavža v Mevkužu" },
    ozbolt: { src: "ozbolt", alt: "Cerkev sv. Ožbolta v Spodnjih Gorjah" },
    landscape: { src: "landscape", alt: "Pogled čez travnike na Gorje" },
    stgeorge: { src: "stgeorge", alt: "Cerkev sv. Jurija v Zgornjih Gorjah" },
    jubilee: { src: "jubilee", alt: "Jadralni padalec nad cerkvijo sv. Jurija" },
    credits: "Fotografije",
    note: "Fotografije so za prikaz na strani po potrebi obrezane in pomanjšane. Za prilagojene fotografije veljajo enake licence kot za izvirnike.",
    authors: [
      {
        title: "Cerkev sv. Jurija v Zgornjih Gorjah",
        author: "© Jošt Gantar / Turizem Bled",
        url: "https://www.bled.si/sl/kaj-videti-poceti/znamenitosti/23/cerkev-sv-jurija/",
        license: "",
        licenseUrl: "",
      },
      credit("Zgornje Gorje", "Robertn", "Zgornje_Gorje.jpg"),
      credit("Cerkev sv. Jurija", "Robertn", "Zgornje_Gorje_-_cerkev_sv._Jurija.jpg"),
      credit("2017-8-Zgornje Gorje (3)", "ModriDirkac", "2017-8-Zgornje_Gorje_%283%29.jpg", "by-sa/4.0"),
      {
        title: "Cerkev sv. Miklavža",
        author: "© Jošt Gantar / Turizem Bled",
        url: "https://www.bled.si/sl/kaj-videti-poceti/znamenitosti/24/cerkev-sv-miklavza/",
        license: "",
        licenseUrl: "",
      },
      {
        title: "Cerkev sv. Ožbolta",
        author: "© Jošt Gantar / Turizem Bled",
        url: "https://www.bled.si/sl/kaj-videti-poceti/znamenitosti/25/cerkev-sv-ozbolta/",
        license: "",
        licenseUrl: "",
      },
      {
        title: "Gorjanski zvon",
        author: "© Župnija Gorje",
        url: "https://zupnija-gorje.rkc.si/",
        license: "",
        licenseUrl: "",
      },
      credit(
        "Jadralni padalec nad Gorjami",
        "Thomas Dahlstrøm Nielsen",
        "Paraglider_passing_St._George%27s_Parish_Church_%28Zgornje_Gorje%29.jpg",
        "by/4.0",
      ),
    ],
  },
};
export type Content = typeof content;
