/** In-page anchors, shared by the layout and sections. */
export const ANCHORS = { main: "vsebina", week: "teden", general: "generalno", why: "zakaj", where: "kje", contact: "kontakt" } as const;

/** Builds the mailto: link from content (subject and body are the firm's own inquiry fields). */
export function mailtoHref(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
