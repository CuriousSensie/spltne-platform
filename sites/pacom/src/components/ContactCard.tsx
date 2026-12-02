import { Icon } from "@/components/Icon";
import { rv } from "@/lib/reveal";
import type { Content } from "@/lib/types";

/** Plain contact details on a ruled card. No map and no third-party embeds. */
export function ContactCard({ contact }: { contact: Content["contact"] }) {
  const { card } = contact;
  return (
    <aside className="ccard" aria-labelledby="ccard-title" {...rv(1)}>
      <h3 id="ccard-title" className="ccard__title">
        {card.title}
      </h3>
      <dl className="ccard__list">
        <div>
          <dt>{card.address}</dt>
          <dd>
            {contact.street}
            <br />
            {contact.city}
          </dd>
        </div>
        <div>
          <dt>{card.unit}</dt>
          <dd>{contact.unit}</dd>
        </div>
        <div>
          <dt>{card.phone}</dt>
          <dd>
            <a className="ccard__link" href={`tel:${contact.phoneTel}`}>
              <Icon name="phone" size={16} />
              <span>{contact.phoneDisplay}</span>
            </a>
          </dd>
        </div>
        <div>
          <dt>{card.email}</dt>
          <dd>
            <a className="ccard__link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </dd>
        </div>
        <div>
          <dt>{card.person}</dt>
          <dd>{contact.person}</dd>
        </div>
      </dl>
      <a className="ccard__fb" href={contact.facebookUrl} target="_blank" rel="noopener noreferrer">
        {contact.facebookLabel}
      </a>
    </aside>
  );
}
