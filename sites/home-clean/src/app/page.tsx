import Image from "next/image";
import { getContent } from "@/lib/content";
import type { Copy } from "@/content";
import { Cabinet } from "@/components/Cabinet";
import { Handset, Mail, Fold, Cloth, Vacuum, Telephone, Skyline } from "@/components/Drawings";
import mark from "./icon.png";
import logo from "@/assets/logo.png";
import lightLogo from "@/assets/logo-light.png";
import kitchen from "@/assets/kuhinja.jpg";
import bath from "@/assets/kopalnica.jpg";
import lounge from "@/assets/dnevna-soba.jpg";
import bedroom from "@/assets/spalnica.jpg";
import reflex from "@/assets/reflex.webp";
import before from "@/assets/before.jpg";
import after from "@/assets/after.jpg";
import van from "@/assets/van.png";

function dial(number: string) {
  const digits = number.replace(/\D/g, "");
  return digits ? "tel:+" + digits.replace(/^0/, "386") : undefined;
}

function Review({ s }: { s: Copy["saturday"] }) {
  if (!s.quote || !s.author) return null;
  return (
    <figure className="review">
      <blockquote>»{s.quote}«</blockquote>
      <figcaption>{s.author}</figcaption>
    </figure>
  );
}

function Introduction({ t }: { t: Copy }) {
  const { saturday: s, identity: i } = t;
  return (
    <section className="morning" data-section="saturday" aria-labelledby="saturday">
      <div className="wrap morning-layout">
        <div className="pitch">
          <p className="area"><Fold />{s.area}</p>
          <h1 id="saturday">{s.heading.before}{s.heading.em && <em>{s.heading.em}</em>}{s.heading.after}</h1>
          <p className="details">{s.details}</p>
          <div className="actions">
            {dial(i.mobile) && <a className="call" href={dial(i.mobile)} data-track><Handset />{s.call}</a>}
            {i.email && <a className="email" href={"mailto:" + i.email}><Mail />{s.write}</a>}
          </div>
          <Review s={s} />
        </div>
        <Cabinet copy={t.cupboard} />
      </div>
    </section>
  );
}

function Scope({ s }: { s: Copy["scope"] }) {
  const rooms = [[s.kitchen, kitchen], [s.bathroom, bath], [s.lounge, lounge], [s.bedroom, bedroom]] as const;
  return (
    <section className="plan pad" data-section="scope" aria-labelledby="scope">
      <div className="wrap">
        <h2 id="scope">{s.heading}</h2>
        <div className="rooms">
          <div className="terms" aria-hidden="true">
            <Image src={mark} alt="" />
            <strong><span>✓</span>{s.routine}</strong>
            <strong><span>＋</span>{s.extra}</strong>
          </div>
          {rooms.map(([room, src]) => (
            <article className="room" key={src.src}>
              <div className="room-shot">
                <Image src={src} alt={room.alt} sizes="(max-width: 700px) 94vw, (max-width: 1000px) 45vw, 260px" />
                <h3>{room.name}</h3>
              </div>
              <p><strong>{s.routine}</strong>{room.routine}</p>
              <p><strong>{s.extra}</strong>{room.extra}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Equipment({ k }: { k: Copy["kit"] }) {
  return (
    <section className="kit pad" data-section="kit" aria-labelledby="kit">
      <div className="wrap tools">
        <h2 id="kit">{k.heading}</h2>
        <figure className="mop">
          <Image src={reflex} alt={k.mopAlt} sizes="(max-width: 800px) 90vw, 530px" />
          <figcaption><h3>{k.mop.name}</h3>{k.mop.use}</figcaption>
        </figure>
        <div className="tool"><Vacuum /><div><h3>{k.vacuum.name}</h3>{k.vacuum.use}</div></div>
        <div className="tool"><Cloth /><div><h3>{k.cloth.name}</h3>{k.cloth.use}</div></div>
      </div>
    </section>
  );
}

function Upholstery({ u }: { u: Copy["upholstery"] }) {
  return (
    <section className="weave pad" data-section="upholstery" aria-labelledby="seating">
      <div className="wrap prints">
        <div>
          <h2 id="seating">{u.heading}</h2>
          <p>{u.advice}</p>
        </div>
        <figure>
          <div className="print">
            <Image src={before} alt={u.beforeAlt} sizes="(max-width: 650px) 88vw, 425px" />
            <strong>{u.before}</strong>
          </div>
          <div className="print">
            <Image src={after} alt={u.afterAlt} sizes="(max-width: 650px) 88vw, 425px" />
            <strong>{u.after}</strong>
          </div>
          <figcaption>{u.credit}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Visit({ t }: { t: Copy }) {
  const { visit: v, identity: i } = t;
  const questions = [...v.questions, v.feedback].filter(q => q.ask.trim() && q.answer.trim());
  return (
    <section className="visit pad" data-section="visit" aria-labelledby="visit">
      <div className="wrap visit-layout">
        <div className="intro">
          <h2 id="visit">{v.heading}</h2>
          <p>{v.history}</p>
        </div>
        <figure className="postcard">
          <div className="town">
            <Skyline />
            <Image src={van} alt={v.vanAlt} sizes="(max-width: 800px) 70vw, 340px" />
            <span className="stamp" aria-hidden="true"><Fold /></span>
          </div>
          <figcaption><strong>{i.neighbourhood}</strong>{i.address}</figcaption>
        </figure>
        <div className="questions">
          <Review s={t.saturday} />
          {questions.map((q, index) => (
            <details key={q.ask} open={index === 0}>
              <summary>{q.ask}</summary>
              <p>{q.answer}</p>
              {q === v.feedback && dial(i.mobile) && <a href={dial(i.mobile)}>{i.mobile}</a>}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Enquiry({ t }: { t: Copy }) {
  const { phonebook: p, identity: i } = t;
  return (
    <section className="desk pad" data-section="phonebook" aria-labelledby="enquiry">
      <div className="wrap conversation">
        <div>
          <h2 id="enquiry">{p.heading}</h2>
          <p>{p.preparation}</p>
          <p>{p.agreement}</p>
          <strong>{p.officeNote}</strong>
        </div>
        <div className="still">
          <Telephone />
          <address>
            <h3>{i.person}</h3>
            {dial(i.mobile) && <a href={dial(i.mobile)} data-track><Handset />{i.mobile}</a>}
            {i.email && <a href={"mailto:" + i.email}><Mail />{i.email}</a>}
          </address>
        </div>
      </div>
    </section>
  );
}

export default async function Page() {
  const t = await getContent();
  const i = t.identity;
  return (
    <div className="home-clean">
      <a href="#main" className="skip">{i.skip}</a>
      <header className="wrap mast">
        <Image src={logo} alt={i.logo} preload />
        {dial(i.mobile) && <a href={dial(i.mobile)} data-track><Handset /><span>{i.call}</span>{i.mobile}</a>}
      </header>
      <main id="main">
        <Introduction t={t} />
        <Scope s={t.scope} />
        <Equipment k={t.kit} />
        <Upholstery u={t.upholstery} />
        <Visit t={t} />
        <Enquiry t={t} />
      </main>
      <footer>
        <div className="wrap">
          <Image src={lightLogo} alt={i.logo} />
          <span>© {i.company}</span>
          {dial(i.office) && <a href={dial(i.office)}>{i.officeLabel} · {i.office}</a>}
        </div>
      </footer>
    </div>
  );
}
