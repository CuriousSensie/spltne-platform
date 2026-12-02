import { Button } from "@/components/Button";
import { getContent } from "@/lib/content";
import { typographic } from "@/lib/typo";
import { HOME_HREF } from "@/data/site";

export default async function NotFound() {
  const t = typographic(await getContent());
  return (
    <section className="s s--paper notfound">
      <div className="container">
        <h1 className="h1 notfound__title">{t.notFound.title}</h1>
        <p className="lead">{t.notFound.text}</p>
        <div className="notfound__actions">
          <Button href={HOME_HREF} icon="arrow">
            {t.notFound.home}
          </Button>
        </div>
      </div>
    </section>
  );
}
