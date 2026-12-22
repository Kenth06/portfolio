import type { Project } from "../content";

const link = "-my-3 py-3 underline decoration-line-2 underline-offset-4 transition-colors hover:decoration-accent";

export function ProjectStory({ project }: { project: Project }) {
  return (
    <div className="grid gap-6">
      <div>
        <h2 className="text-ui font-medium text-ink">The idea</h2>
        <p className="max-w-measure pt-2 text-copy text-ink-2">{project.idea}</p>
      </div>
      <div>
        <h2 className="text-ui font-medium text-ink">What I built</h2>
        <ul className="max-w-measure">
          {project.details?.map((d) => (
            <li key={d} className="pt-2 text-copy text-ink-2">
              {d}
            </li>
          ))}
        </ul>
      </div>
      <p className="font-mono text-label text-ink-3">{project.tech.join(", ")}</p>
      {(project.url || project.github) && (
        <p className="flex gap-6 text-ui text-ink">
          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" className={link}>
              Live site
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className={link}>
              Source
            </a>
          )}
        </p>
      )}
    </div>
  );
}
