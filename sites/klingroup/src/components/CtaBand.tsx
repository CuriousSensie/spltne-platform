import { Btn } from "@/components/Btn";
import { Title } from "@/components/Title";
import { ROUTES } from "@/lib/site";
import type { Content, TitleValue } from "@/lib/types";

interface Props {
  contact: Content["contact"];
  eyebrow?: string;
  title: TitleValue;
  primary: string;
  note?: string;
}

/** Dark closing band: one headline, the free-visit button and the phone number. */
export function CtaBand({ contact, eyebrow, title, primary, note }: Props) {
  return (
    <section className="cta band" aria-labelledby="cta-title">
      <div className="container cta__grid">
        <div>
          {eyebrow ? <p className="eyebrow rv">{eyebrow}</p> : null}
          <h2 id="cta-title" className="display t-h1 rv" style={{ marginTop: "1.25rem", ["--i" as string]: 1 }}>
            <Title value={title} />
          </h2>
          <div className="cta__actions rv" style={{ ["--i" as string]: 2 }}>
            <Btn href={`${ROUTES.contact}#ogled`}>{primary}</Btn>
          </div>
          {note ? <p className="small rv" style={{ marginTop: "1.25rem" }}>{note}</p> : null}
        </div>
        <div className="rv" style={{ ["--i" as string]: 3 }}>
          <p className="small">{contact.callPrefix}</p>
          <a className="cta__phone" href={`tel:${contact.phoneTel}`}>
            {contact.phoneDisplay}
          </a>
          <p className="small" style={{ marginTop: "1rem" }}>
            {contact.street}, {contact.city}
          </p>
        </div>
      </div>
    </section>
  );
}
