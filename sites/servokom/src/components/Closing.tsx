import Image from "next/image";
import leaves from "@/assets/bg-top.jpg";
import type { Copy } from "@/content";
import { Call, Mail, Icon } from "./Actions";

export function Library({ copy }: { copy: Copy["library"] }) {
  return (
    <section data-section="library" className="library" aria-labelledby="ziri">
      <div className="wrap librarySpread">
        <div><h2 id="ziri">{copy.base.name}</h2><p>{copy.base.body}</p></div>
        <div className="books">
          <svg viewBox="0 0 360 170" aria-hidden="true">
            <defs>
              <pattern id="paper" width="8" height="4" patternUnits="userSpaceOnUse">
                <rect width="8" height="4" fill="white"/><path d="M0 1h8" stroke="#569ab2"/>
              </pattern>
            </defs>
            <g fill="url(#paper)" stroke="#06253b" strokeWidth="2.5" strokeLinejoin="round">
              <path d="M0 160h360v8H0z" fill="#0e4667"/>
              <path d="M43 159l-17-18h265l33 18z"/>
              <path d="M55 113l-19-17h275l21 17z"/>
              <path d="M67 67L39 45l115-19 35 20L321 19l21 22-158 25z" fill="#fff"/>
              <path d="M44 44q84-37 142-13 46-34 127-13l27 22q-95-20-156 23Q116 34 66 67z"/>
              <path d="M44 31q55-32 130-5 45-26 123-19l30 22q-75-14-143 29Q122 24 66 52z" fill="white"/>
              <path d="M174 26l10 32M81 27q42-10 68 3m-60 4q42-9 67 4m54-6 52-13m-44 17 65-14" stroke="#67abc6"/>
              <path d="M220 30q15-8 32-9l20 12v52h-29V41z" fill="#abf448"/>
            </g>
          </svg>
          <span>{copy.volume} <b>{copy.second}</b></span>
          <span>{copy.volume} <b>{copy.first}</b></span>
        </div>
        <div><h3>{copy.source.name}</h3><p>{copy.source.body}</p></div>
      </div>
    </section>
  );
}

function vcard(b: Copy["business"]) {
  const escape = (s: string) => s.replace(/([\\,;])/g, "\\$1").replace(/\r\n?|\n/g, "\\n");
  const name = escape(b.name);
  const lines = [
    "BEGIN:VCARD", "VERSION:3.0", `N:${name};;;;`, `FN:${name}`, `ORG:${name}`,
    `ADR;TYPE=WORK:;;${escape(b.street)};${escape(b.town)};;${escape(b.zip)};`,
    b.tel && `TEL;TYPE=WORK,VOICE:${escape(b.tel)}`,
    b.email && `EMAIL;TYPE=WORK:${escape(b.email)}`, "END:VCARD",
  ];
  return "data:text/vcard;charset=utf-8," + encodeURIComponent(lines.filter(Boolean).join("\r\n") + "\r\n");
}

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
          <a className="save" href={vcard(b)} download="servokom.vcf"><Icon name="save"/>{copy.save}</a>
        </address>
      </div>
    </section>
  );
}
