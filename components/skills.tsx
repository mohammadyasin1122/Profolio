"use client";

import { skillGroups } from "@/lib/data";
import { Section, SectionHeader } from "./ui/section";
import { Stagger, StaggerItem } from "./ui/motion-primitives";

export function Skills() {
  return (
    <Section id="skills" className="border-t border-line">
      <SectionHeader
        eyebrow="Toolkit"
        title="What I work"
        accent="with"
        description="The stack I reach for, grouped by the job it does."
      />

      <Stagger className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
        {skillGroups.map((group) => (
          <StaggerItem
            key={group.title}
            className="bg-bg-elev p-7 transition-colors duration-300 hover:bg-bg-inset"
          >
            <h3 className="u-eyebrow text-ink">{group.title}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-line bg-bg px-3 py-1.5 text-xs text-ink-soft transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
