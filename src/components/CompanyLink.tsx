import type { Experience } from "../content";

export function CompanyLink({ job }: { job: Experience }) {
  if (!job.companyUrl) return job.company;
  return (
    <a
      href={job.companyUrl}
      target="_blank"
      rel="noreferrer"
      className="underline decoration-line-2 underline-offset-4 transition-colors hover:decoration-accent"
    >
      {job.company}
    </a>
  );
}
