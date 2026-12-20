import Image from "next/image";
import drawer from "@/assets/site_ciscenje_3.jpg";
import tap from "@/assets/site_ciscenje_4.jpg";
import type { Content } from "@/lib/types";
import { Glint, Lock } from "./Icons";
import { Title } from "./Title";

export function Privacy({ copy }: { copy: Content["discretion"] }) {
  return (
    <section data-section="privacy" aria-labelledby="privacy-title" className="wrap privacy">
      <div className="drawer">
        <Image src={drawer} alt={copy.drawer} sizes="(max-width: 840px) 135vw, 870px"/>
        <Image src={tap} alt={copy.tap} sizes="360px"/>
        <Glint/>
      </div>
      <div className="promise">
        <Lock/>
        <Title id="privacy-title" value={copy.title}/>
        {[copy.home, copy.office].map((item) => (
          <div key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
