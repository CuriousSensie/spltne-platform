import Image from "next/image";
import leaves from "@/assets/bg-top.jpg";
import type { Copy } from "@/content";
import { Call, Mail, Icon } from "./Actions";

export function Enquiry({ copy, business: b }: { copy: Copy["enquiry"]; business: Copy["business"] }) {
  return (
    <section data-section="enquiry" className="enquiry" aria-labelledby="talk">
      <Image src={leaves} alt="" fill unoptimized/>
      <div className="wrap enquirySpread">
        <div><h2 id="talk">{copy.prompt.name}</h2><p>{copy.prompt.body}</p></div>
        <address>
          <Call business={b}/>
          <Mail business={b}/>
          <div><Icon name="pin"/>{b.street}, {b.zip} {b.town}</div>
          {b.email && copy.emailAction ? (
            <a className="enquiryButton" href={`mailto:${b.email}`}>{copy.emailAction}</a>
          ) : null}
        </address>
      </div>
    </section>
  );
}
