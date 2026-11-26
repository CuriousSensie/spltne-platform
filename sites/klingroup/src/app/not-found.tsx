import { Btn } from "@/components/Btn";
import { getContent } from "@/lib/content";
import { ROUTES } from "@/lib/site";

export default async function NotFound() {
  const t = await getContent();
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">{t.notFound.eyebrow}</p>
        <h1 className="display t-h1" style={{ marginTop: "1.25rem", maxWidth: "16ch" }}>
          {t.notFound.title}
        </h1>
        <p className="lead" style={{ marginTop: "1.75rem" }}>
          {t.notFound.body}
        </p>
        <div className="hero__actions">
          <Btn href={ROUTES.home}>{t.notFound.home}</Btn>
          <Btn href={ROUTES.contact} variant="ghost">
            {t.notFound.contact}
          </Btn>
        </div>
      </div>
    </section>
  );
}
