import { DosegGauge } from "@/components/DosegGauge";
import { DosegSection } from "@/components/DosegSection";
import { Plate } from "@/components/Plate";
import { SectionHead } from "@/components/SectionHead";
import { Title } from "@/components/Title";
import { DOSEG_STEPS } from "@/data/doseg";
import type { Content } from "@/lib/types";

/** The signature section: sticky height gauge on the left, six steps on the right. */
export function Doseg({ doseg, plateLabel }: { doseg: Content["doseg"]; plateLabel: string }) {
  const badges = doseg.steps.map((s) => s.badge);
  return (
    <DosegSection labelledBy="doseg-title">
      <div className="container">
        <SectionHead id="doseg-title" eyebrow={doseg.eyebrow} dim={doseg.dim} title={<Title value={doseg.title} />} lead={doseg.lead} dark />
        <div className="doseg__stage">
          <div className="doseg__gauge" role="img" aria-label={doseg.gaugeAria}>
            <DosegGauge unit={doseg.unit} badges={badges} variant="full" />
            <DosegGauge unit={doseg.unit} badges={badges} variant="ruler" />
          </div>
          <ol className="doseg__steps" role="list">
            {doseg.steps.map((step, i) => {
              const data = DOSEG_STEPS[i];
              const plate = data?.plate;
              const plateText = plate ? doseg.plates[plate.content] : undefined;
              return (
                <li key={step.name} className="step" data-step data-h={data?.h ?? 0}>
                  <div className="step__body rv">
                    <p className="step__badge">{step.badge}</p>
                    <h3 className="h3 step__name">{step.name}</h3>
                    <p className="step__text">{step.text}</p>
                  </div>
                  {plate && plateText ? (
                    <Plate
                      className={`step__plate step__plate--${plate.image}`}
                      image={plate.image}
                      alt={plateText.alt}
                      caption={plateText.caption}
                      label={plateLabel}
                      ratio={plate.ratio}
                      sizes="(max-width: 900px) 80vw, 520px"
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
        <p className="doseg__note">{doseg.note}</p>
      </div>
    </DosegSection>
  );
}
