"use client";
import { useState } from "react";
import { Picture, More, directions, Icon } from "./ui";
import type { Content } from "@/content";

const villages = ["miklavz", "jurij", "ozbolt"] as const;
type Village = (typeof villages)[number];
type Props = { t: Content; full?: boolean; selected?: string };
export function Churches({ t, full, selected }: Props) {
  const [key, choose] = useState<Village>(villages.find((v) => v === selected) ?? "jurij");
  const c = t.churches,
    active = c[key];
  const Heading = full ? "h1" : "h2";
  return (
    <section className="churches" data-section="cerkve">
      <div className="wrap">
        <Heading>{c.title}</Heading>
        <p>{c.hint}</p>
        <div className="arches" role="group" aria-label={c.hint}>
          {villages.map((v) => (
            <button key={v} aria-pressed={key === v} onClick={() => choose(v)}>
              <span className="arch">
                <Picture photo={t.photos[v]} sizes="(max-width:800px) 30vw, 300px" />
              </span>
              <span>{c[v].village}</span>
            </button>
          ))}
        </div>
        <div className="dedication" aria-live="polite">
          <h3>{active.title}</h3>
          <p>{active.body}</p>
          {full ? (
            <>
              <p>{active.detail}</p>
              <div className="church-links">
                <a className="more" href={directions(active.title + ", " + active.village)}>
                  <Icon name="pin" />
                  {t.office.map}
                </a>
                <More href="/zgodovina" label={t.history.title} />
              </div>
            </>
          ) : (
            <More href={"/cerkve?kraj=" + key} label={c.link} />
          )}
        </div>
      </div>
    </section>
  );
}

export function History({ t, full }: Props) {
  const [index, choose] = useState(0);
  const h = t.history,
    items = full ? h.events : h.events.filter((_, i) => [0, 3, 4, 6].includes(i));
  const event = items[index] ?? items[0];
  if (!event)
    return full ? (
      <section data-section="zgodovina" className="wrap archive">
        <h1>{h.title}</h1>
        <More href="/cerkve" label={t.churches.title} />
      </section>
    ) : null;
  const photo = Object.entries(t.photos).find(([key]) => key === event.photo)?.[1];
  const Heading = full ? "h1" : "h2";
  return (
    <section data-section="zgodovina" className="history wrap">
      <div className="past" data-photo={event.photo} key={event.date}>
        <Picture
          photo={photo && typeof photo === "object" && "src" in photo ? photo : t.photos.hero}
          sizes="(max-width:800px) 100vw, 610px"
        />
      </div>
      <div className="dates">
        <Heading>{h.title}</Heading>
        <div className="years" role="group" aria-label={h.hint}>
          {items.map((item, i) => (
            <button key={item.date} aria-pressed={i === index} onClick={() => choose(i)}>
              {item.date}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="story">
          <h3>{event.title}</h3>
          <p>{event.body}</p>
        </div>
        {full ? <More href="/cerkve" label={t.churches.title} /> : <More href="/zgodovina" label={h.link} />}
      </div>
    </section>
  );
}
