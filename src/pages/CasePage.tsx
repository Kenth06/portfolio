import { useId, useState } from "react";
import type { Project, Shot } from "../content";
import { ContactBlock } from "../components/ContactBlock";
import { FieldHeader } from "../components/FieldHeader";
import { Footer } from "../components/Footer";
import { isPhone, ProjectShot } from "../components/ProjectImage";
import { ProjectStory } from "../components/ProjectStory";
import { cases, tabHref } from "../route";

const link = "text-ink underline decoration-line-2 underline-offset-4 transition-colors hover:decoration-accent";

function Figure({ project, shot, eager }: { project: Project; shot: Shot; eager: boolean }) {
  const [full, setFull] = useState(false);
  const id = useId();
  const phone = isPhone(shot);
  const long = shot.height / shot.width > (phone ? 2.3 : 0.8);
  const crop = long && !full ? `overflow-hidden ${phone ? "aspect-[390/844]" : "aspect-[16/10]"}` : "";

  return (
    <figure className={phone ? "w-64 max-w-full" : ""}>
      <div id={id} className={`border border-line ${crop}`}>
        <ProjectShot project={project} shot={shot} sizes={phone ? "16rem" : "(min-width: 64rem) 62vw, 90vw"} eager={eager} />
      </div>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 pt-3 text-ui text-ink-2">
        {shot.caption}
        {long && (
          <button onClick={() => setFull((v) => !v)} aria-expanded={full} aria-controls={id} className={`-my-3 py-3 ${link}`}>
            {full ? "Show less" : "Show full page"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}

export function CasePage({ project }: { project: Project }) {
  const shots = project.shots ?? [];

  return (
    <div>
      <FieldHeader title={project.title} meta={`${project.category} · ${project.shortDate}`} seed={21 + cases.indexOf(project)} />
      <section className="px-6 pb-20 pt-10 sm:px-10 sm:pb-24 lg:px-14">
        <a href={tabHref("Projects")} className={`-my-3 inline-block py-3 text-ui ${link}`}>
          All projects
        </a>
        <div className="grid gap-x-16 gap-y-12 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <ProjectStory project={project} />
          </div>
          <div className="grid gap-12">
            {shots
              .filter((s) => !isPhone(s))
              .map((s, i) => (
                <Figure key={s.file} project={project} shot={s} eager={i === 0} />
              ))}
            {shots.some(isPhone) && (
              <div className="flex flex-wrap items-start gap-10">
                {shots.filter(isPhone).map((s) => (
                  <Figure key={s.file} project={project} shot={s} eager={false} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <ContactBlock />
      <Footer />
    </div>
  );
}
