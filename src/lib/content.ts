/**
 * All copy and data for the page.
 *
 * Products and prices below are the client's real range and price list. Where a
 * product appears in the client's own shelf photograph, `crop` positions that
 * photograph inside the card instead of using a flat colour tile — see
 * public/img/shelf-jars.jpeg. Everything else falls back to the typographic
 * package treatment, which is the design's answer to missing photography.
 *
 * Still not real, and marked as such on screen: stock levels and the
 * "co se děje" entries. Address, phone and e-mail render as visible
 * placeholders. Never replace a placeholder with an invented fact.
 */

/** Confirmed — taken from the client's mockups. */
export const store = {
  name: "Casa Borzoi",
  wordmarkTop: "CASA",
  wordmarkBottom: "BORZOI",
  tagline: "Vaše sousedská večerka",
  hoursShort: "Po–Ne 8–21",
  hoursLong: "Vaše večerka od pondělí do neděle 8–21",
  intro:
    "Věříme, že jídlo je víc než obyčejné štěstí: jsou to momenty se spojit, cestovat a cítit se doma.",
};

/** Not established yet. Rendered visibly as placeholders, never as fact. */
export const unknown = {
  address: "[ADRESA — doplnit]",
  city: "[MĚSTO — doplnit]",
  phone: "[TELEFON — doplnit]",
  email: "[E-MAIL — doplnit]",
};

export const STOCK_NOTE = "Skladová dostupnost je orientační";
export const HAPPENINGS_NOTE = "Ukázkový obsah";
export const FEATURED_TITLE = "Co u nás najdete";

/**
 * A region of the shelf photograph to show in a product card, as
 * background-position plus a zoom percentage for background-size.
 */
export type Crop = { x: string; y: string; zoom: number };

export type Product = {
  name: string;
  brand?: string;
  unit: string;
  /** Kč. */
  price: string;
  crop?: Crop;
  /** Flat packaging colour, used when there is no photograph of the product. */
  swatch?: string;
};

/** The client's price list. */
export const products: Product[] = [
  {
    brand: "Země Projekt",
    name: "Kváskový chleba",
    unit: "Páteční bochník",
    price: "145",
    swatch: "#E8C99B",
  },
  {
    brand: "Babbo",
    name: "Sugo di pomodoro",
    unit: "340 g",
    price: "179",
    crop: { x: "34%", y: "39%", zoom: 260 },
  },
  {
    brand: "Materia",
    name: "Zavařenina ve skle",
    unit: "Crema di zucca",
    price: "189",
    crop: { x: "76%", y: "44%", zoom: 300 },
  },
  {
    brand: "Cravers",
    name: "Lískooříšková pomazánka",
    unit: "Sklenice",
    price: "209",
    swatch: "#C89A6A",
  },
  {
    brand: "Oskar",
    name: "Konzervovaná ryba",
    unit: "120 g",
    price: "165",
    swatch: "#CFE0B4",
  },
  {
    name: "Portugalská sardinka v olivovém oleji",
    unit: "120 g",
    price: "285",
    crop: { x: "68%", y: "80%", zoom: 240 },
  },
  {
    name: "Španělský extra panenský olivový olej",
    unit: "500 ml",
    price: "490",
    swatch: "#B9D4DC",
  },
  {
    name: "Řemeslná pálivá omáčka",
    unit: "Lahev",
    price: "195",
    swatch: "#D9412B",
  },
  {
    name: "Řemeslná limonáda",
    unit: "Plechovka",
    price: "79",
    swatch: "#E9C9D6",
  },
  {
    brand: "Ajala",
    name: "Hořká čokoláda 70 %",
    unit: "Tabulka",
    price: "145",
    swatch: "#F0F0EA",
  },
];

/** The six that lead the page. */
export const featured = products.slice(0, 6);

export type Stock = {
  category: string;
  items: string;
  state: "plno" | "málo" | "vyprodáno";
};

/** Categories follow the real range; the states are illustrative for now. */
export const shelves: Stock[] = [
  { category: "Pečivo", items: "kváskový chleba Země Projekt", state: "plno" },
  { category: "Omáčky a sugo", items: "Babbo — arrabbiata, melanzane, peperoni", state: "plno" },
  { category: "Zavařeniny a pomazánky", items: "Materia, Cravers", state: "málo" },
  { category: "Konzervy a ryby", items: "Oskar, portugalské sardinky", state: "plno" },
  { category: "Olej a ocet", items: "španělský extra panenský olivový olej", state: "plno" },
  { category: "Sýry", items: "Pirate! a sezónní výběr", state: "málo" },
  { category: "Koření a omáčky", items: "řemeslné pálivé omáčky", state: "plno" },
  { category: "Sladké", items: "Ajala 70 %, sušenky", state: "plno" },
  { category: "Nápoje", items: "řemeslné limonády, vody", state: "plno" },
  { category: "Drogerie", items: "mýdla, prací prostředky", state: "vyprodáno" },
];

export type Happening = {
  when: string;
  title: string;
  body: string;
};

/** Sample data — the "what's going on" column. */
export const happenings: Happening[] = [
  {
    when: "Pátek",
    title: "Kváskový chleba ze Země Projekt",
    body: "Páteční bochník naskladňujeme ráno mezi 8 a 9. Kdo přijde dřív, má výběr.",
  },
  {
    when: "Tento týden",
    title: "Nová police se sugo Babbo",
    body: "Přidali jsme tři varianty — arrabbiata, melanzane a peperoni.",
  },
  {
    when: "Sobota",
    title: "Degustace olivových olejů",
    body: "Od 10 do 13 můžete u pultu zkusit tři oleje z nové dodávky.",
  },
];

export const nav = [
  { label: "Akce", href: "#akce" },
  { label: "V regálech", href: "#regaly" },
  { label: "Co se děje", href: "#deje" },
  { label: "Kde nás najdete", href: "#kontakt" },
];

export const stateLabel: Record<Stock["state"], string> = {
  plno: "Na skladě",
  málo: "Posledních pár",
  vyprodáno: "Vyprodáno",
};
