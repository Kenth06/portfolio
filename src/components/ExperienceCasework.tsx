import { experience, type Experience } from "../content";
import { CompanyLink } from "./CompanyLink";
import { RichText } from "./RichText";

const companies = experience.reduce<Experience[][]>((groups, job) => {
  const last = groups[groups.length - 1];
  if (last?.[0].company === job.company) last.push(job);
  else groups.push([job]);
  return groups;
}, []);

export function ExperienceCasework() {
  return (
    <div className="grid gap-20 lg:gap-28">
      {companies.map((jobs) => (
        <section key={jobs[0].company}>
          <h3 className="text-title font-medium text-ink">
            <CompanyLink job={jobs[0]} />
          </h3>
          {jobs.map((job) => (
            <div key={job.period} className="pt-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-4">
                <h4 className="text-subhead font-medium text-ink">{job.role}</h4>
                <p className="flex flex-wrap gap-x-3 font-mono text-label tabular-nums text-ink-3">
                  <span className="text-ink-2">{job.period}</span>
                  <span>{job.location}</span>
                </p>
              </div>
              <dl className="border-b border-line">
                {job.highlights.map(({ title, text }) => (
                  <div
                    key={title}
                    className="grid gap-x-14 gap-y-1 border-t border-line py-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
                  >
                    <dt className="text-subhead font-medium text-ink">{title}</dt>
                    <dd className="max-w-[44rem] text-copy text-ink-2">
                      <RichText text={text} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
