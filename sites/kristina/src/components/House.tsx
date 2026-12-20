"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import model from "@/assets/hisa.webp";
import { ANCHORS, mailtoHref } from "@/lib/site";
import type { Content } from "@/lib/types";
import { Glint, MailIcon, PhoneIcon, PinIcon, Pointer } from "./Icons";
import { Home, Office, Stairs } from "./Rooms";
import { Title } from "./Title";

const rooms = { office: Office, stairs: Stairs, home: Home };
type Room = keyof typeof rooms;
const keys: Room[] = ["office", "stairs", "home"];

type Props = Pick<Content, "welcome" | "house" | "contact" | "enquiry">;

export function House({ welcome, house, contact, enquiry }: Props) {
  const [active, setActive] = useState<Room>("office");
  const panel = useRef<HTMLElement>(null);
  const scope = house[active];
  function choose(room: Room) {
    setActive(room);
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "nearest" });
  }
  return (
    <>
      <section data-section="hero" className="hero" aria-labelledby="intro-title">
        <div className="wrap hero-grid">
          <div className="intro">
            <p className="year"><PinIcon />{welcome.eyebrow}</p>
            <Title id="intro-title" as="h1" value={welcome.title}/>
            <p className="lead">{welcome.sub}</p>
            <div className="actions">
              <a className="btn" href={`tel:${contact.phoneTel}`} data-track>
                <PhoneIcon/>{welcome.primaryCta} {contact.phoneDisplay}
              </a>
              <a className="link" href={mailtoHref(contact.email, enquiry.subject, enquiry.body)}>
                <MailIcon/>{welcome.secondaryCta}
              </a>
            </div>
          </div>
          <div className="model" role="group" aria-label={house.hint}>
            <span className="shine"><Glint/></span>
            <Image src={model} alt={welcome.photoAlt} unoptimized preload />
            <span className="hint"><span>{house.hint}</span><Pointer/></span>
            {keys.map((room) => (
              <button key={room} type="button" aria-controls={ANCHORS.services}
                aria-pressed={active === room} className={`pin pin-${room}`} onClick={() => choose(room)}>
                <i aria-hidden="true" />{house[room].name}
              </button>
            ))}
          </div>
        </div>
        <svg aria-hidden="true" className="swoop" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path fill="#053848" d="M0 76C425 -42 1084 167 1440 3V100H0Z"/>
        </svg>
      </section>
      <section className="rooms" id={ANCHORS.services} data-section="rooms" aria-labelledby="rooms-title" tabIndex={-1} ref={panel}>
        <div className="wrap room-grid">
          <div>
            <h2 id="rooms-title">{house.title}</h2>
            <div className="selectors" role="group" aria-label={house.hint}>
              {keys.map((room) => {
                const Drawing = rooms[room];
                return (
                  <button type="button" key={room} aria-pressed={active === room}
                    onClick={() => setActive(room)} aria-controls="scope">
                    <Drawing/>{house[room].name}
                  </button>
                );
              })}
            </div>
          </div>
          <div id="scope" className="scope" aria-live="polite" aria-atomic="true">
            <div key={active}>
              <h3>{scope.heading}</h3>
              <p>{scope.body}</p>
            </div>
            <a className="link" href={mailtoHref(contact.email, `${enquiry.subject} – ${scope.name}`, enquiry.body)}>
              <MailIcon/>{house.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
