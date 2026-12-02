import { Photo } from "@/components/Photo";
import { Title } from "@/components/Title";
import { rv } from "@/lib/reveal";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

export function Team({ team }: { team: Content["team"] }) {
  return (
    <section id={ANCHORS.team} className="team section" aria-labelledby="team-title">
      <div className="wrap">
        <div className="team__top">
          <figure className="team__figure" {...rv()}>
            <Photo k="team" alt={team.photoAlt} sizes="(min-width: 1024px) 700px, 100vw" />
            <figcaption>{team.caption}</figcaption>
          </figure>
          <header className="team__head" {...rv(1)}>
            <p className="eyebrow">{team.eyebrow}</p>
            <h2 id="team-title" className="h2">
              <Title value={team.title} />
            </h2>
            <p className="lead">{team.body}</p>
          </header>
        </div>
        {team.voices.length > 0 ? (
          <div className="team__voices">
            <h3 className="team__voices-title" {...rv()}>
              {team.voicesTitle}
            </h3>
            <div className="team__voices-list">
              {team.voices.map((v, i) => (
                <figure key={v.author} className="voice" {...rv(i)}>
                  <blockquote>
                    <p>{`„${v.text}“`}</p>
                  </blockquote>
                  <figcaption>{v.author}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
