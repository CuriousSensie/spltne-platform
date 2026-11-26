import { Btn } from "@/components/Btn";
import type { Job } from "@/data/jobs";

interface Props {
  job: Job;
  requirements: string;
  benefits: string;
  apply: string;
  applyHref: string;
}

export function JobCard({ job, requirements, benefits, apply, applyHref }: Props) {
  return (
    <article className="job">
      <p className="eyebrow">
        {job.place} · {job.type}
      </p>
      <h3 className="display t-h3">{job.title}</h3>
      <p className="prose">{job.summary}</p>
      <div className="grid12" style={{ rowGap: "1rem" }}>
        <div style={{ gridColumn: "1 / -1" }}>
          <h4 className="small" style={{ fontWeight: 600 }}>
            {requirements}
          </h4>
          <ul className="small">
            {job.requirements.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <h4 className="small" style={{ fontWeight: 600 }}>
            {benefits}
          </h4>
          <ul className="small">
            {job.benefits.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
      <div>
        <Btn href={applyHref}>{apply}</Btn>
      </div>
    </article>
  );
}
