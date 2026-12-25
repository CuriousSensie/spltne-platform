import { content as t } from "@/content";
import { Icon, Picture, More, pdf, external, directions } from "@/components/ui";
import { Churches, History } from "@/components/Explore";

export default function Home() {
  const { mass: m, notices: n, archive: a, guides: g } = t;
  const place = m.times[0]?.place;
  const shared = place && m.times.every((row) => row.place === place);
  const church = [t.churches.jurij, t.churches.miklavz, t.churches.ozbolt].find((c) => c.village === place);
  const location = church ? church.title + ", " + place : place;
  const issue = a.issues[0];
  return (
    <>
      <section data-section="uvod" className="hero">
        <Picture photo={t.photos.hero} sizes="100vw" priority />
        <div className="wrap">
          <h1>{t.brand.name}</h1>
          <p>{t.brand.welcome}</p>
          <a href="#mase">
            {m.title}
            <Icon name="arrow" />
          </a>
        </div>
      </section>
      <section data-section="mase" id="mase">
        <span className="bell">
          <Icon name="bell" size={32} />
        </span>
        <div className="spread wrap">
          <div>
            <h2>{m.title}</h2>
            {shared && location && (
              <a title={t.office.map} className="more location" href={directions(location)}>
                <Icon name="pin" size={18} />
                {location}
                <Icon name="out" size={16} />
              </a>
            )}
            <table className={shared ? "shared" : undefined} aria-label={m.title}>
              <tbody>
                {m.times.map((row) => (
                  <tr key={row.day + row.hour}>
                    <th scope="row">{row.day}</th>
                    <td>{row.hour}</td>
                    {!shared && <td>{row.place}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
            <p>{m.note}</p>
          </div>
          <div className="notices">
            <h2>{n.title}</h2>
            <a className="more" href={external(n.url)}>
              {n.facebook}
              <Icon name="out" size={18} />
            </a>
            <div className="bulletin">
              {issue && (
                <a className="paper" href={pdf(issue.file) ?? "/gorjanski-zvon"}>
                  <Picture photo={issue.cover} sizes="125px" />
                </a>
              )}
              <div>
                <h3>{a.title}</h3>
                {issue && (
                  <p>
                    <strong>{a.archived}</strong>
                    <br />
                    {issue.date}
                  </p>
                )}
                <More href="/gorjanski-zvon" label={a.label} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="help" data-section="pomoc">
        <div className="wrap">
          <h2>{g.help}</h2>
          <div className="choices">
            {(["krst", "poroka", "pogreb", "stik"] as const).map((name, i) => (
              <a key={name} href={name === "stik" ? "/stik" : "/zakramenti#" + name}>
                <Icon name={name} size={40} />
                {[g.baptism, g.wedding, g.funeral, g.contact][i]}
              </a>
            ))}
          </div>
        </div>
      </section>
      <Churches t={t} />
      <History t={t} />
      <section className="features" data-section="skupnost">
        <div className="wrap">
          {(
            [
              ["skupnost", t.life, t.photos.landscape],
              ["obnova", t.works, t.photos.stgeorge],
            ] as const
          ).map(([href, f, photo]) => (
            <article key={href}>
              <div className="scene">
                <Picture photo={photo} sizes="(max-width:800px) 100vw, 700px" />
              </div>
              <h2>{f.title}</h2>
              <p>{f.lead}</p>
              <More href={"/" + href} label={f.link} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
