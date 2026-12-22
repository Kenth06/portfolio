import { experience } from "../content";
import { CompanyLink } from "./CompanyLink";

export function ExperienceSummary() {
  return (
    <ol className="border-b border-line">
      {experience.map((job) => (
        <li
          key={job.period}
          className="grid grid-cols-1 gap-x-8 gap-y-2 border-t border-line py-6 sm:grid-cols-[11rem_minmax(0,1fr)] lg:grid-cols-[13rem_minmax(0,1fr)_auto]"
        >
          <p className="font-mono text-label leading-7 tabular-nums text-ink-3">{job.period}</p>
          <h3 className="text-subhead font-medium text-ink">
            {job.role} <span className="text-ink-3">at</span> <CompanyLink job={job} />
          </h3>
          <p className="font-mono text-label leading-7 text-ink-3 sm:col-start-2 lg:col-start-auto">{job.location}</p>
        </li>
      ))}
    </ol>
  );
}
