"use client";

import type { ReactNode } from "react";
import { Reveal } from "./motion-primitives";

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 lg:py-36 ${className}`}>
      <div className="u-container">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  /** Rendered after the title in editorial serif italic. */
  accent?: string;
  description?: string;
  align?: "left" | "center";
}) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start";

  return (
    <div className={`flex max-w-3xl flex-col ${alignment}`}>
      <Reveal>
        <span className="u-eyebrow flex items-center gap-2.5">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="u-display mt-5 text-4xl sm:text-5xl md:text-6xl">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="u-serif text-muted">{accent}</span>
            </>
          ) : null}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.14}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
