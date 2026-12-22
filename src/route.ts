import { useEffect, useState } from "react";
import { projects, type Project } from "./content";

export type Tab = "Home" | "Projects" | "About";
export type Route = { tab: Tab; project?: Project };

export const tabs: Tab[] = ["Home", "Projects", "About"];
export const cases = projects.filter((p) => p.group !== "earlier");

export const tabHref = (tab: Tab) => `#${tab.toLowerCase()}`;
export const caseHref = (project: Project) => `#projects/${project.slug}`;

function readRoute(): Route {
  const [name, slug] = window.location.hash.slice(1).toLowerCase().split("/");
  const tab = tabs.find((t) => t.toLowerCase() === name) ?? "Home";
  return { tab, project: tab === "Projects" ? cases.find((p) => p.slug === slug) : undefined };
}

/** Each history entry keeps its own scroll offset, because pages change height between routes. */
export function useRoute() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    history.scrollRestoration = "manual";
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => history.replaceState({ y: window.scrollY }, ""), 100);
    };
    const onPop = () => {
      window.clearTimeout(timer);
      setRoute(readRoute());
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPop);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  return route;
}

export const savedScroll = () => (history.state as { y?: number } | null)?.y ?? 0;
