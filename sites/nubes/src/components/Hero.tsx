import { JOB_IMAGES } from "@/lib/jobs";
import type { Content } from "@/lib/types";
import { BeforeAfter } from "./BeforeAfter";
import type { Job } from "./BeforeAfter";
import { Confetti } from "./Confetti";
import { MailIcon, PhoneIcon } from "./Icons";
import { Title } from "./Title";

/** Hero: the promise, three proof points, one action (call) and the before/after slider built from real photos. */
export function Hero({ t }: { t: Content }) {
  const h = t.hero;
  const jobs: Job[] = h.jobs.flatMap((j, i) => {
    const images = JOB_IMAGES[i];
    return images ? [{ name: j.name, note: j.note, beforeAlt: j.beforeAlt, afterAlt: j.afterAlt, images }] : [];
  });
  return (
    <section className="hero" data-section="hero" aria-labelledby="hero-h">
      <Confetti set="hero" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{h.eyebrow}</p>
          <Title as="h1" id="hero-h" value={h.title} />
          <p className="lead">{h.sub}</p>
          <div className="hero__cta">
            <a className="btn btn--tang" href={`tel:${t.contact.phoneTel}`} data-track>
              <PhoneIcon width={22} height={22} />
              <span>{h.primaryCta}</span>
            </a>
            <a className="btn btn--ghost" href={`mailto:${t.contact.email}`}>
              <MailIcon width={22} height={22} />
              <span>{h.secondaryCta}</span>
            </a>
          </div>
          <ul className="proof">
            {h.chips.map((chip, i) => (
              <li key={chip}>
                <i className={`cf cf--${(["sky", "leaf", "tang", "grape"] as const)[i % 4]}`} aria-hidden="true" />
                <span>{chip}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__art">
          <span className="hero__cloud" aria-hidden="true" />
          <BeforeAfter
            jobs={jobs}
            sliderLabel={h.sliderLabel}
            hint={h.sliderHint}
            beforeLabel={h.beforeLabel}
            afterLabel={h.afterLabel}
            jobsLabel={h.jobsLabel}
            sourceNote={h.sourceNote}
          />
          <blockquote className="sticker" lang="sl">
            <p>{h.quote}</p>
            <footer>{h.quoteName}</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
