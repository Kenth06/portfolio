import { projects } from "../content";
import { ContactBlock } from "../components/ContactBlock";
import { ExperienceSummary } from "../components/ExperienceSummary";
import { Footer } from "../components/Footer";
import { HomeHero } from "../components/HomeHero";
import { ProjectNames } from "../components/ProjectNames";
import { Section } from "../components/Section";
import { cases, tabHref } from "../route";

const more = "-my-3 py-3 text-ui text-ink-2 underline decoration-line-2 underline-offset-4 transition-colors hover:text-ink";

export function HomePage({ animateEntrance }: { animateEntrance: boolean }) {
  return (
    <div>
      <HomeHero animateEntrance={animateEntrance} />

      <Section
        title="Selected work"
        action={
          <a href={tabHref("Projects")} className={more}>
            All {projects.length} projects
          </a>
        }
      >
        <ProjectNames projects={cases} />
      </Section>

      <Section
        title="Where I've worked"
        action={
          <a href={tabHref("About")} className={more}>
            Full history
          </a>
        }
      >
        <ExperienceSummary />
      </Section>

      <ContactBlock />
      <Footer />
    </div>
  );
}
