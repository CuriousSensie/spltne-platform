import Image from "next/image";
import { Hero } from "@/components/Hero";
import { References } from "@/components/References";
import { Workplace } from "@/components/Workplace";
import { Spaces } from "@/components/Spaces";
import { Coverage } from "@/components/Coverage";
import { Arrow, Call, Mail, Phone } from "@/components/Icons";
import logo from "@/assets/logo.png";
import windowPhoto from "@/assets/window.png";
import { getContent } from "@/lib/content";

export default async function Page() {
  const { identity, descent, references, workplace, spaces, coverage, enquiry } = await getContent();
  return (
    <div className="abc" id="vrh">
      <a className="skip" href="#vsebina">{identity.skip}</a>
      <header className="wrap">
        <a className="logo" href="#vrh">
          <Image src={logo} alt={identity.logo} sizes="74px" preload />
        </a>
        <Call details={identity} />
      </header>
      <main id="vsebina" tabIndex={-1}>
        <Hero descent={descent} identity={identity} />
        <References copy={references} />
        <Workplace copy={workplace} />
        <Spaces copy={spaces} />
        <Coverage coverage={coverage} identity={identity} />
        <section className="contact" data-section="pogovor" aria-labelledby="contact">
          <Image src={windowPhoto} alt={enquiry.alt} fill sizes="(max-width:860px) 100vw, 70vw" />
          <div className="wrap">
            <div className="invitation">
              <div className="receiver">
                <Phone />
                <svg aria-hidden="true" viewBox="0 0 300 80" fill="none">
                  <path d="M0 77h87c118 0 90-74 53-74s-61 74 69 74h91" stroke="var(--yellow)" strokeWidth="6" />
                </svg>
              </div>
              <h2 id="contact">{enquiry.title}</h2>
              <p>{enquiry.intro}</p>
              <div className="actions">
                <Call details={identity} short />
                <Mail details={identity} label={identity.email} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Image src={logo} alt={identity.logo} sizes="56px" />
        <div><strong>{identity.company}</strong><address>{identity.address}</address></div>
        <p>{identity.year}</p>
        <a href="#vrh">{identity.top} <Arrow /></a>
      </footer>
    </div>
  );
}
