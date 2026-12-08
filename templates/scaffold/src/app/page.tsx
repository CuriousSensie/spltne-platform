import { getContent } from "@/lib/content";

/**
 * Placeholder skeleton showing the template-track rules (playbook/RULES.md): minimal header, `data-section` on every
 * section inside <main>, contact by tel:/mailto: links only, no form. Replace the look completely; keep the rules.
 */
export default async function Page() {
  const t = await getContent();
  return (
    <>
      <header>
        <strong>{t.brand.name}</strong>
        <a href={`tel:${t.contact.phoneTel}`}>
          {t.brand.callLabel} {t.contact.phoneDisplay}
        </a>
      </header>
      <main>
        <section data-section="hero">
          <h1>
            {t.hero.title.before}
            {t.hero.title.em ? <em>{t.hero.title.em}</em> : null}
            {t.hero.title.after}
          </h1>
          <p>{t.hero.sub}</p>
          <a href={`tel:${t.contact.phoneTel}`}>{t.hero.primaryCta}</a>{" "}
          <a href={`mailto:${t.contact.email}`}>{t.hero.secondaryCta}</a>
        </section>
        <section data-section="services">
          <h2>
            {t.services.title.before}
            {t.services.title.em ? <em>{t.services.title.em}</em> : null}
            {t.services.title.after}
          </h2>
          {t.services.groups.map((g) => (
            <article key={g.name}>
              <h3>{g.name}</h3>
              <p>{g.lead}</p>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
