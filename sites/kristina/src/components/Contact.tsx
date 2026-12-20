import Image from "next/image";
import hand from "@/assets/site_roka_ciscenje.jpg";
import type { Content } from "@/lib/types";
import { ANCHORS, mailtoHref } from "@/lib/site";
import { Glint, MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { Title } from "./Title";

type Props = Pick<Content, "invitation" | "contact" | "enquiry">;

export function Contact({ invitation, contact, enquiry }: Props) {
  return (
    <section data-section="contact" id={ANCHORS.contact} aria-labelledby="contact-title" className="contact">
      <div className="wrap sheet">
        <div className="glove">
          <Image src={hand} alt="" sizes="(max-width: 840px) 94vw, 400px" fill/>
          <Glint/>
        </div>
        <div className="invite">
          {invitation.eyebrow && <p>{invitation.eyebrow}</p>}
          <Title id="contact-title" value={invitation.title}/>
          <p>{invitation.body}</p>
          <div className="actions">
            <a className="btn" href={`tel:${contact.phoneTel}`} data-track>
              <PhoneIcon/>{invitation.phoneLabel} {contact.phoneDisplay}
            </a>
            <a className="link" href={mailtoHref(contact.email, enquiry.subject, enquiry.body)}>
              <MailIcon/><span className="sr">{invitation.emailLabel} </span>{contact.email}
            </a>
          </div>
          <address><strong><PinIcon/>{invitation.addressLabel}</strong><span>{contact.street}, {contact.city}</span></address>
        </div>
      </div>
    </section>
  );
}
