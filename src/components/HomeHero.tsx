import { AsciiField } from "../ascii/AsciiField";
import { tabHref } from "../route";

export function HomeHero({ animateEntrance = false }: { animateEntrance?: boolean }) {
  const enter = animateEntrance ? "animate-enter" : "";

  return (
    <section className="flex h-svh min-h-[36rem] flex-col bg-field text-field-ink">
      <div className="relative mt-20 min-h-0 flex-1 overflow-hidden">
        <AsciiField className="absolute inset-0 h-full w-full" fontSize={13} />
      </div>
      <div className="flex flex-col gap-7 px-6 pb-10 pt-8 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:px-14 lg:pb-14">
        <h1 tabIndex={-1} className={`max-w-[15em] text-display-sm font-medium outline-none sm:text-display xl:text-display-lg ${enter}`}>
          I&rsquo;m Kenneth, a <span className="whitespace-nowrap">full-stack</span> developer and AI engineer.
        </h1>
        <div className={`lg:max-w-xs lg:flex-none ${enter} [animation-delay:80ms]`}>
          <p className="text-copy">Agents, RAG pipelines, automation and APIs, most of it running on the edge.</p>
          <div className="flex flex-wrap items-center gap-3 pt-6">
            <a
              href={tabHref("Projects")}
              className="inline-flex h-11 items-center rounded-full bg-field-ink px-6 text-ui font-medium text-field transition-transform duration-160 ease-out active:scale-[0.97]"
            >
              View projects
            </a>
            <a
              href={tabHref("About")}
              className="inline-flex h-11 items-center rounded-full border border-field-ink/40 px-6 text-ui font-medium transition-[scale,border-color] duration-160 ease-out hover:border-field-ink active:scale-[0.97]"
            >
              About me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
