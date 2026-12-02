import { MAILTO_MAX_LENGTH } from "@/lib/site";

export interface MailtoInput {
  email: string;
  subject: string;
  greeting: string;
  intro: string;
  /** One `Label: value` line per filled field. The last entry may be the free-text note (it is shortened if needed). */
  lines: ReadonlyArray<{ label: string; value: string; flexible?: boolean }>;
  signoff: string;
  name?: string;
}

const CRLF = "\r\n";

const encode = (s: string): string => encodeURIComponent(s);

function compose(i: MailtoInput, lines: ReadonlyArray<{ label: string; value: string }>): string {
  const body = [
    i.greeting,
    "",
    i.intro,
    "",
    ...lines.map((l) => `${l.label}: ${l.value}`),
    "",
    i.signoff,
    ...(i.name ? [i.name] : []),
  ]
    .join(CRLF);
  return `mailto:${i.email}?subject=${encode(i.subject)}&body=${encode(body)}`;
}

/** Builds a mailto: URL (CRLF-joined, percent-encoded) and keeps it under MAILTO_MAX_LENGTH by shortening the note. */
export function buildMailto(input: MailtoInput): string {
  const lines = input.lines.map(({ label, value }) => ({ label, value }));
  let href = compose(input, lines);
  if (href.length <= MAILTO_MAX_LENGTH) return href;
  const flexIndex = input.lines.findIndex((l) => l.flexible);
  const flex = input.lines[flexIndex];
  if (!flex) return href;
  let value = flex.value;
  while (href.length > MAILTO_MAX_LENGTH && value.length > 0) {
    value = value.slice(0, Math.max(0, value.length - Math.max(10, Math.ceil(value.length * 0.1)))).trimEnd();
    lines[flexIndex] = { label: flex.label, value: value ? `${value}…` : "" };
    href = compose(input, lines.filter((l) => l.value !== ""));
  }
  return href;
}

/** Plain link without a body, for the no-JavaScript fallback. */
export function plainMailto(email: string, subject: string): string {
  return `mailto:${email}?subject=${encode(subject)}`;
}
