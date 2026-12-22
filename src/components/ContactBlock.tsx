import { useEffect, useRef, useState } from "react";
import { socialLinks } from "../content";
import { FlareMark } from "../flare/FlareMark";

const emailHref = socialLinks.find((l) => l.label === "Email")?.href ?? "mailto:";
const email = emailHref.replace("mailto:", "");
const COPIED_HOLD_MS = 1800;

export function ContactBlock() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = emailHref;
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), COPIED_HOLD_MS);
  };

  return (
    <section className="bg-field text-field-ink lg:grid lg:min-h-[40rem] lg:grid-cols-2">
      <FlareMark className="h-[20rem] sm:h-[26rem] lg:order-2 lg:h-auto" />
      <div className="flex flex-col justify-end px-6 pb-14 sm:px-10 lg:px-14">
        <h2 className="text-display-sm font-medium sm:text-display lg:text-display-lg">Want to work together?</h2>
        <p className="max-w-measure pt-5 text-copy-lg">
          Whether you have a project in mind or just want to chat, my inbox is always open.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
          <a
            href={emailHref}
            className="inline-flex h-11 items-center rounded-full bg-field-ink px-6 text-ui font-medium text-field transition-transform duration-160 ease-out active:scale-[0.97]"
          >
            Send an email
          </a>
          <button
            onClick={copy}
            aria-label={`Copy ${email}`}
            className="py-3 font-mono text-label underline decoration-field-ink/40 underline-offset-4 transition-colors hover:decoration-field-ink"
          >
            {copied ? "Address copied" : email}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? "Email address copied" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
