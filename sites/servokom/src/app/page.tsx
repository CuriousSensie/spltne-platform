import Image from "next/image";
import logo from "@/assets/servokom.png";
import { getContent } from "@/lib/content";
import { Call, Mail, Icon } from "@/components/Actions";
import { Coating } from "@/components/Coating";
import { Window } from "@/components/Window";
import { Hall } from "@/components/Hall";
import { Surfaces } from "@/components/Surfaces";
import { Library, Enquiry } from "@/components/Closing";

export default async function Home() {
  const t = await getContent();
  const { business: b, opening } = t;

  return (
    <>
      <a className="skip" href="#vsebina">{b.skip}</a>
      <header id="vrh" className="mast">
        <div className="wrap">
          <Image src={logo} alt={b.logo} width={169} unoptimized/>
          <Call business={b}/>
        </div>
      </header>
      <main id="vsebina">
        <Coating copy={t.coating}>
          <div className="lead">
            <div className="local"><Icon name="pin"/>{b.locality}<i/>{b.history}</div>
            <h1 id="intro">{opening.title}</h1>
            <p>{opening.intro}</p>
            <div className="actions">
              <Call business={b} label={opening.call}/>
              <Mail business={b} label={opening.mail}/>
            </div>
          </div>
        </Coating>
        <Window copy={t.windows}/>
        <Hall copy={t.factory}/>
        <Surfaces copy={t.treatments}/>
        <Library copy={t.library}/>
        <Enquiry copy={t.enquiry} business={b}/>
      </main>
      <footer className="bottom">
        <div className="wrap">
          <span>© {b.name}</span>
          <a href="#vrh">{b.back}<Icon name="up"/></a>
        </div>
      </footer>
    </>
  );
}
