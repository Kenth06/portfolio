import { useEffect, useLayoutEffect, useRef } from "react";
import { TopNav } from "./components/TopNav";
import { AboutPage } from "./pages/AboutPage";
import { CasePage } from "./pages/CasePage";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { caseHref, savedScroll, useRoute, type Route } from "./route";

const HOME_TITLE = document.title;

export function App() {
  const route = useRoute();
  const { tab, project } = route;
  const first = useRef(route);
  const previous = useRef<Route>(route);

  useLayoutEffect(() => {
    window.scrollTo(0, savedScroll());
  }, [route]);

  useEffect(() => {
    const name = project?.title ?? tab;
    document.title = name === "Home" ? HOME_TITLE : `${name} | Kenneth Rios`;

    const from = previous.current;
    previous.current = route;
    if (from === route || document.activeElement !== document.body) return;
    const opener = from.project && !project && document.querySelector<HTMLElement>(`a[href="${caseHref(from.project)}"]`);
    (opener || document.querySelector<HTMLElement>("h1"))?.focus({ preventScroll: true });
  }, [route, tab, project]);

  return (
    <main className="relative min-h-screen bg-bg font-sans text-ink">
      <TopNav active={tab} />
      <div key={project?.slug ?? tab}>
        {tab === "Home" && <HomePage animateEntrance={route === first.current} />}
        {tab === "Projects" && (project ? <CasePage project={project} /> : <ProjectsPage />)}
        {tab === "About" && <AboutPage />}
      </div>
    </main>
  );
}
