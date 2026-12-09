import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { PhoneIcon, Roof, Sparkle, TruckIcon } from "./Icons";
import { Title } from "./Title";

/** Company-specific section: the machine rental, drawn as a tear-off ticket. */
export function Rental({ t }: { t: Content }) {
  const r = t.rental;
  const d = t.contact;
  return (
    <section className="section section--gold" id={ANCHORS.rental} data-section="rental" aria-labelledby="rental-h">
      <div className="wrap rental">
        <div className="rental__copy">
          <p className="eyebrow">{r.eyebrow}</p>
          <Title id="rental-h" value={r.title} />
          <p className="lead">{r.body}</p>
          <p className="rental__pickup">
            <TruckIcon />
            {r.pickup}
          </p>
          <p className="rental__alt">
            {r.altLine} <a href={`#${ANCHORS.bill}`}>{r.altLink}</a>
          </p>
        </div>

        <div className="ticket">
          <div className="ticket__main">
            <Sparkle className="ticket__star" />
            <Roof className="ticket__roof" />
            <p className="ticket__label">{r.ticketLabel}</p>
            <h3 className="ticket__price">{r.ticketPrice}</h3>
            <p className="ticket__unit">{r.ticketUnit}</p>
          </div>
          <div className="ticket__stub">
            <dl>
              {r.rows.map((row) => (
                <div key={row.name}>
                  <dt>{row.name}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <a className="btn btn--ink" href={`tel:${d.phoneTel}`} data-track>
              <PhoneIcon />
              <span>{r.callLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
