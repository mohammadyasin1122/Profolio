"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/data";
import { Section, SectionHeader } from "./ui/section";
import { Reveal } from "./ui/motion-primitives";

export function ExperienceTimeline() {
  const trackRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 70%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section id="experience" className="border-t border-line">
      <SectionHeader
        eyebrow="Experience"
        title="Where I've"
        accent="been"
        description="Five teams, one platform. Each role added a layer — retail scale, payment security, education at classroom volume."
      />

      <ol ref={trackRef} className="relative mt-14 md:mt-20">
        {/* progress rail */}
        <div
          aria-hidden="true"
          className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-line md:block"
        >
          <motion.div
            className="h-full w-full origin-top bg-accent"
            style={{ scaleY: lineScale }}
          />
        </div>

        {experience.map((job, i) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <Reveal delay={0.05 * i}>
              <div className="group grid gap-5 border-b border-line py-9 md:grid-cols-[auto_1fr] md:gap-10 md:py-11 md:pl-0">
                {/* node + years */}
                <div className="flex items-center gap-4 md:w-40 md:items-start">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 hidden h-[15px] w-[15px] shrink-0 rounded-full border-2 transition-colors duration-300 md:block ${
                      job.current
                        ? "border-accent bg-accent"
                        : "border-line bg-bg group-hover:border-accent"
                    }`}
                  />
                  <div className="md:pt-0.5">
                    <p className="u-display text-sm tracking-tight text-muted">
                      {job.start} &mdash; {job.end}
                    </p>
                    {job.current ? (
                      <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Current
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* body */}
                <div className="md:grid md:grid-cols-[1fr_1.1fr] md:gap-10">
                  <div>
                    <h3 className="u-display text-2xl md:text-3xl">{job.role}</h3>
                    <p className="mt-2 text-sm text-accent">{job.company}</p>
                    <p className="mt-1 text-xs text-muted">
                      {job.location} · {job.period}
                    </p>
                  </div>

                  <div className="mt-5 md:mt-1">
                    <p className="text-sm leading-relaxed text-muted md:text-base">
                      {job.blurb}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
