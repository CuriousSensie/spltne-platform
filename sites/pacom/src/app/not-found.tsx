import { Btn } from "@/components/Btn";
import { getContent } from "@/lib/content";
import { ANCHORS } from "@/lib/site";

export default async function NotFound() {
  const t = await getContent();
  return (
    <section className="notfound section">
      <div className="wrap">
        <h1 className="h2">{t.notFound.title}</h1>
        <p className="lead">{t.notFound.body}</p>
        <Btn href={`/#${ANCHORS.top}`} icon="arrow">
          {t.notFound.link}
        </Btn>
      </div>
    </section>
  );
}
