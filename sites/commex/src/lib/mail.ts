/** Builds a mailto: link. Subject and body are percent-encoded so č š ž and line breaks survive. */
export function mailto(email: string, subject: string, body?: string): string {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${email}?${query.join("&")}`;
}
