import type { Content } from "@/lib/types";

export type FormKind = "ogled" | "prijava";

export interface OgledValues {
  spaceType: string;
  service: string;
  place: string;
  area: string;
  frequency: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
}

export interface ApplyValues {
  name: string;
  phone: string;
  email: string;
  place: string;
  message: string;
  consent: boolean;
}

export type Errors<T> = Partial<Record<keyof T, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s/().-]{6,}$/;

export const emptyOgled: OgledValues = {
  spaceType: "",
  service: "",
  place: "",
  area: "",
  frequency: "",
  name: "",
  company: "",
  email: "",
  phone: "",
  message: "",
  consent: false,
};

export const emptyApply: ApplyValues = { name: "", phone: "", email: "", place: "", message: "", consent: false };

type Msg = Content["form"];

export function validateOgledStep1(v: OgledValues, m: Msg): Errors<OgledValues> {
  const e: Errors<OgledValues> = {};
  if (!v.spaceType) e.spaceType = m.errSpace;
  if (!v.service) e.service = m.errService;
  if (!v.place.trim()) e.place = m.errPlace;
  return e;
}

function contactErrors(v: { name: string; email: string; phone: string; consent: boolean }, m: Msg) {
  const e: Errors<{ name: string; email: string; phone: string; consent: boolean }> = {};
  if (v.name.trim().length < 2) e.name = m.errName;
  if (!EMAIL_RE.test(v.email.trim())) e.email = m.errEmail;
  if (!PHONE_RE.test(v.phone.trim())) e.phone = m.errPhone;
  if (!v.consent) e.consent = m.errConsent;
  return e;
}

export function validateOgledStep2(v: OgledValues, m: Msg): Errors<OgledValues> {
  return contactErrors(v, m);
}

export function validateApply(v: ApplyValues, m: Msg): Errors<ApplyValues> {
  const e: Errors<ApplyValues> = contactErrors(v, m);
  if (!v.place.trim()) e.place = m.errPlace;
  return e;
}

/** Plain-text body shared by the mailto: fallback and the server e-mail. Labels come from content. */
export function ogledBody(v: OgledValues, m: Msg): string {
  const line = (label: string, value: string) => (value.trim() ? `${label}: ${value.trim()}` : "");
  return [
    m.mailIntro,
    "",
    line(m.spaceType, v.spaceType),
    line(m.service, v.service),
    line(m.place, v.place),
    line(m.area, v.area ? `${v.area} ${m.areaUnit}` : ""),
    line(m.frequency, v.frequency),
    "",
    line(m.name, v.name),
    line(m.company, v.company),
    line(m.email, v.email),
    line(m.phone, v.phone),
    line(m.message, v.message),
  ]
    .filter((l, i, a) => l !== "" || (a[i - 1] ?? "") !== "")
    .join("\n");
}

export function applyBody(v: ApplyValues, m: Content["apply"], f: Msg): string {
  const line = (label: string, value: string) => (value.trim() ? `${label}: ${value.trim()}` : "");
  return [m.mailIntro, "", line(f.name, v.name), line(f.phone, v.phone), line(f.email, v.email), line(m.place, v.place), line(m.message, v.message)]
    .filter((l, i, a) => l !== "" || (a[i - 1] ?? "") !== "")
    .join("\n");
}

export function mailtoHref(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
