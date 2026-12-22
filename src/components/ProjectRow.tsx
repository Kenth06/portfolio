import type { Project } from "../content";

/** Earlier work, which has no screens to show. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="grid gap-x-14 gap-y-4 border-t border-line py-10 first-of-type:border-t-0 first-of-type:pt-0 lg:grid-cols-2">
      <div>
        <p className="flex flex-wrap gap-x-3 font-mono text-label text-ink-3">
          <span className="text-ink-2">{project.category}</span>
          <span className="tabular-nums">{project.shortDate}</span>
        </p>
        <h3 className="pt-3 text-heading font-medium text-ink">{project.title}</h3>
      </div>
      <div>
        <p className="max-w-measure text-copy text-ink">{project.summary}</p>
        <ul className="max-w-measure">
          {project.details?.map((d) => (
            <li key={d} className="pt-3 text-copy text-ink-2">
              {d}
            </li>
          ))}
        </ul>
        <p className="pt-4 font-mono text-label text-ink-3">{project.tech.join(", ")}</p>
      </div>
    </article>
  );
}
