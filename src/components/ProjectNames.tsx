import { useState } from "react";
import type { Project } from "../content";
import { caseHref } from "../route";
import { ProjectImage } from "./ProjectImage";

export function ProjectNames({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <div className="grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
      <ol className="self-start border-b border-line">
        {projects.map((p, i) => (
          <li key={p.slug} className="border-t border-line">
            <a
              href={caseHref(p)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(i)}
              className={`block py-6 text-ink lg:py-3 lg:transition-colors lg:duration-150 ${i === active ? "" : "lg:text-ink-3"}`}
            >
              <ProjectImage project={p} sizes="90vw" className="mb-4 lg:hidden" />
              <span className="flex items-baseline justify-between gap-6">
                <span className="text-title font-medium lg:text-display-sm">{p.title}</span>
                <span className="flex-none font-mono text-label tabular-nums text-ink-3">{p.shortDate}</span>
              </span>
              <span className="block pt-2 text-copy text-ink-2 lg:hidden">{p.summary}</span>
            </a>
          </li>
        ))}
      </ol>
      <div aria-hidden className="hidden lg:block">
        <div className="sticky top-10">
          <div className="grid">
            {projects.map((p, i) => (
              <div
                key={p.slug}
                className={`col-start-1 row-start-1 transition-opacity duration-150 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
              >
                <ProjectImage project={p} sizes="55vw" className="aspect-[16/10] object-contain" />
              </div>
            ))}
          </div>
          <p className="max-w-measure pt-5 text-copy text-ink-2">{project.summary}</p>
          <p className="pt-2 font-mono text-label text-ink-3">
            {project.shots?.length === 1 ? "1 screen" : `${project.shots?.length} screens`}
          </p>
        </div>
      </div>
    </div>
  );
}
