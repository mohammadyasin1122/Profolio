"use client";

import { services } from "@/lib/data";
import { Section, SectionHeader } from "./ui/section";
import { Stagger, StaggerItem } from "./ui/motion-primitives";

export function Services() {
  return (
    <Section id="services" className="border-t border-line">
      <SectionHeader
        eyebrow="What I do"
        title="Four things I"
        accent="do well"
        description="The work I'm hired for, from the first Xcode project to a signed build in review."
      />

      <Stagger className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-20 md:grid-cols-2">
        {services.map((service) => (
          <StaggerItem
            key={service.index}
            as="article"
            className="group relative bg-bg-elev p-8 transition-colors duration-300 hover:bg-bg-inset md:p-10 lg:p-12"
          >
            <span className="u-eyebrow block text-accent">{service.index}</span>

            <h3 className="u-display mt-6 text-2xl md:text-3xl">{service.title}</h3>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted md:text-base">
              {service.body}
            </p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {service.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-xs text-ink-soft"
                >
                  {item}
                </li>
              ))}
            </ul>

            {/* corner accent that reveals on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-8 top-8 h-2 w-2 rounded-full bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:right-10 md:top-10"
            />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
