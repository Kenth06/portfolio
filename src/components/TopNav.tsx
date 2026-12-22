import { profile } from "../content";
import { tabHref, tabs, type Tab } from "../route";

export function TopNav({ active }: { active: Tab }) {
  return (
    <header className="absolute inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-6 text-field-ink sm:px-10 lg:px-14">
      <a
        href={tabHref("Home")}
        className="-my-3 whitespace-nowrap py-3 text-wordmark font-medium transition-opacity hover:opacity-80"
      >
        {profile.name}
      </a>

      <nav aria-label="Primary">
        <ul className="flex items-center gap-5 sm:gap-7">
          {tabs.map((tab) => (
            <li key={tab}>
              <a
                href={tabHref(tab)}
                onClick={(e) => {
                  if (window.location.hash !== tabHref(tab)) return;
                  e.preventDefault();
                  window.scrollTo(0, 0);
                }}
                aria-current={active === tab ? "page" : undefined}
                className={`relative -my-1.5 block py-3 text-ui transition-opacity ${active === tab ? "opacity-100" : "opacity-70 hover:opacity-100"}`}
              >
                {tab}
                {active === tab && <span className="absolute inset-x-0 bottom-1 h-px bg-field-ink" />}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
