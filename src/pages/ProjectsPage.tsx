import { projects } from "../content";
import { ContactBlock } from "../components/ContactBlock";
import { FieldHeader } from "../components/FieldHeader";
import { Footer } from "../components/Footer";
import { ProjectNames } from "../components/ProjectNames";
import { ProjectRow } from "../components/ProjectRow";
import { Section } from "../components/Section";
import { cases } from "../route";

const earlier = projects.filter((p) => p.group === "earlier");

export function ProjectsPage() {
  return (
    <div>
      <FieldHeader title="Projects" meta={`${projects.length} projects · 2024–2026`} seed={21} />
      <section className="px-6 py-16 sm:px-10 sm:py-24 lg:px-14">
        <h2 className="sr-only">Selected work</h2>
        <ProjectNames projects={cases} />
      </section>
      <Section title="Earlier work">
        {earlier.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </Section>
      <ContactBlock />
      <Footer />
    </div>
  );
}
