/** Pure price maths for the "Vaš račun" receipt. Prices come from content (digits as text, comma or point). */
export interface Tier { upTo: string; price: string }
export interface BillItem {
  name: string;
  detail: string;
  price: string;
  priceMax: string;
  per: string;
  kind: string;
  tiers: Tier[];
}
export interface Range { min: number; max: number }

export const KIND_AREA = "area";

/** "3,7" -> 3.7; anything unreadable -> 0. */
export function num(s: string): number {
  const n = Number(s.replace(",", ".").trim());
  return Number.isFinite(n) ? n : 0;
}

/** Unit price for a quantity: stepped (tiers by total area) or flat, with an optional upper price. */
export function unitRate(item: BillItem, qty: number): Range {
  if (item.tiers.length > 0) {
    const tier = item.tiers.find((t) => t.upTo.trim() === "" || qty <= num(t.upTo)) ?? item.tiers[item.tiers.length - 1];
    const p = tier ? num(tier.price) : 0;
    return { min: p, max: p };
  }
  const min = num(item.price);
  return { min, max: item.priceMax.trim() ? num(item.priceMax) : min };
}

export function lineTotal(item: BillItem, qty: number): Range {
  const r = unitRate(item, qty);
  return { min: r.min * qty, max: r.max * qty };
}

/** 100 -> "100 €", 11.1 -> "11,10 €" (non-breaking space before the euro sign). */
export function money(n: number): string {
  const v = Math.round(n * 100) / 100;
  const s = Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", ",");
  return `${s} €`;
}

/** Price as printed on a button or in the static list: "100 €", "5–7 €", plus " / m²" when per-unit text exists. */
export function priceLabel(item: BillItem): string {
  const lo = item.tiers.length > 0 ? Math.min(...item.tiers.map((t) => num(t.price))) : num(item.price);
  const hi = item.tiers.length > 0 ? Math.max(...item.tiers.map((t) => num(t.price))) : item.priceMax.trim() ? num(item.priceMax) : lo;
  const body = lo === hi ? money(lo) : `${money(lo).replace(" €", "")}–${money(hi)}`;
  return item.per ? `${body} ${item.per}` : body;
}

/** "7 €" for a flat amount, "5–7 €" for a range. */
export function rangeText(min: number, max: number): string {
  return min === max ? money(min) : `${money(min).replace(" €", "")}–${money(max)}`;
}
