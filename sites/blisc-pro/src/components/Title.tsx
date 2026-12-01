interface TitleValue {
  before: string;
  em?: string | undefined;
  after?: string | undefined;
}

/** Renders a `title()` content field: plain text with an optional accent part (upright, orange). */
export function Title({ t }: { t: TitleValue }) {
  return (
    <>
      {t.before}
      {t.em ? <em>{t.em}</em> : null}
      {t.after}
    </>
  );
}
