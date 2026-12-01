import { Button } from "@/components/Button";
import { RoofOrnament } from "@/components/RoofOrnament";
import { getContent } from "@/lib/content";

export default async function NotFound() {
  const t = await getContent();
  return (
    <section className="nf" data-surface="navy" aria-labelledby="nf-title">
      <RoofOrnament className="nf__roof" glints />
      <div className="container nf__in">
        <h1 id="nf-title" className="nf__title">
          {t.notFound.title}
        </h1>
        <p className="lead">{t.notFound.body}</p>
        <Button href="/" variant="solid" large>
          {t.notFound.link}
        </Button>
      </div>
    </section>
  );
}
