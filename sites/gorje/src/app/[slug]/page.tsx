import { notFound } from "next/navigation";
import { content as t } from "@/content";
import { Icon, Links, Picture, More, pdf, external, directions } from "@/components/ui";
import { Churches, History } from "@/components/Explore";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ kraj?: string }> };
export default async function ParishPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { office: o, brand: b, guides: g, archive: a } = t;
  const directory = (
    <div className="wrap directory">
      <a href="/">
        <Icon name="arrow" />
        {b.home}
      </a>
      <details>
        <summary>{b.directory}</summary>
        <Links t={t} />
      </details>
    </div>
  );
  if (slug === "cerkve")
    return (
      <>
        {directory}
        <Churches t={t} full selected={(await searchParams).kraj} />
      </>
    );
  if (slug === "zgodovina")
    return (
      <>
        {directory}
        <History t={t} full />
      </>
    );
  if (slug === "gorjanski-zvon")
    return (
      <>
        {directory}
        <section data-section={slug} className="wrap archive">
          <h1>{a.title}</h1>
          <p>{a.intro}</p>
          <div className="issues">
            {a.issues
              .filter((item) => pdf(item.file))
              .map((item) => (
                <a key={item.date} href={pdf(item.file) ?? external(a.url)}>
                  <span className="paper">
                    <Picture photo={item.cover} sizes="240px" />
                  </span>
                  <h3>{item.date}</h3>
                  <span className="more">
                    {a.pdf}
                    <Icon name="out" />
                  </span>
                </a>
              ))}
          </div>
          <More href={external(a.url) ?? "/"} label={a.source} />
        </section>
      </>
    );
  const feature = slug === "skupnost" ? t.life : slug === "obnova" ? t.works : null;
  if (!feature && slug !== "stik" && slug !== "zakramenti") notFound();
  const contact = (
    <div className="office">
      <a className="call" href={"tel:" + o.tel}>
        <Icon name="phone" />
        {o.phone}
      </a>
      <a href={"mailto:" + o.email}>{o.email}</a>
    </div>
  );
  return (
    <>
      {directory}
      <section data-section={slug} className="wrap inside">
        <div>
          {feature ? (
            <>
              <h1>{feature.title}</h1>
              <p>{feature.lead}</p>
              {feature.articles.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
              {contact}
            </>
          ) : slug === "stik" ? (
            <>
              <h1>{o.title}</h1>
              <h3>{o.priest}</h3>
              <p>{o.intro}</p>
              {contact}
              <p>
                {o.address}
                <br />
                {o.town}
              </p>
              <More href={directions(o.address + ", " + o.town)} label={o.map} />
            </>
          ) : (
            <>
              <h1>{g.title}</h1>
              {g.items.map((item) => (
                <details key={item.id}>
                  <summary>{item.title}</summary>
                  <div id={item.id}>
                    <p>{item.body}</p>
                    <a className="more" href={"tel:" + o.tel}>
                      <Icon name="phone" />
                      {o.call} · {o.phone}
                    </a>
                  </div>
                </details>
              ))}
            </>
          )}
        </div>
        <div className="portrait">
          <Picture
            photo={
              slug === "skupnost"
                ? t.photos.landscape
                : slug === "obnova"
                  ? t.photos.stgeorge
                  : t.photos.jurij
            }
            sizes="(max-width:800px) 90vw,500px"
          />
        </div>
      </section>
    </>
  );
}
