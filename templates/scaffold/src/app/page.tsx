import { getContent } from "@/lib/content";

export default async function Page() {
  const t = await getContent();
  return (
    <main>
      <h1>
        {t.hero.title.before}
        {t.hero.title.em ? <em>{t.hero.title.em}</em> : null}
        {t.hero.title.after}
      </h1>
      <p>{t.hero.sub}</p>
      <a href="#kontakt">{t.hero.cta}</a>
      <ul>
        {t.features.map((f) => (
          <li key={f.name}>
            <h2>{f.name}</h2>
            <p>{f.body}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
