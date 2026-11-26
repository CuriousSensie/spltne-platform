/** Space-separated ids of a field's hint and error paragraphs, for aria-describedby. */
export const describedBy = (id: string, hasHint: boolean, hasError: boolean): string | undefined => {
  const ids = [hasHint ? `${id}-hint` : "", hasError ? `${id}-err` : ""].filter(Boolean).join(" ");
  return ids || undefined;
};
