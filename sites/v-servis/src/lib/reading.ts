interface Readable {
  intro: string;
  closing: string;
  sections: readonly { heading: string; paragraphs: readonly string[]; bullets: readonly string[] }[];
}

/** Words / 200 wpm, rounded up, at least one minute. */
export function readingMinutes(a: Readable): number {
  const text = [
    a.intro,
    a.closing,
    ...a.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...s.bullets]),
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
