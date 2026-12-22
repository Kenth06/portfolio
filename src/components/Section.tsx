import type { ReactNode } from "react";

export function Section({
  title,
  action,
  children,
  id,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="border-t border-line px-6 py-20 sm:px-10 sm:py-24 lg:px-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-title font-medium text-ink sm:text-display-sm">{title}</h2>
        </div>
        {action}
      </div>
      <div className="pt-12 sm:pt-16">{children}</div>
    </section>
  );
}
