"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { projectGroups, type Project } from "@/lib/data";
import { Section, SectionHeader } from "./ui/section";
import { EASE, Reveal } from "./ui/motion-primitives";
import { ScrollScale } from "./ui/scroll-scale";
import { ProjectCover } from "./ui/project-cover";

type Tagged = Project & { group: string };

const ALL = "All work";

export function Projects() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(ALL);

  const all = useMemo<Tagged[]>(
    () =>
      projectGroups.flatMap((group) =>
        group.projects.map((p) => ({ ...p, group: group.category })),
      ),
    [],
  );

  const filters = useMemo(
    () => [ALL, ...projectGroups.map((g) => g.category)],
    [],
  );

  const visible = active === ALL ? all : all.filter((p) => p.group === active);

  const caption =
    active === ALL
      ? `${all.length} shipped products across retail, finance, education and mobility`
      : projectGroups.find((g) => g.category === active)?.caption ?? "";

  return (
    <Section id="projects" className="border-t border-line">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          eyebrow="Selected work"
          title="Apps I've"
          accent="built"
          description="From a national bill payment platform to a supermarket giant's storefront — a selection of what has shipped."
        />
      </div>

      {/* ------------------------------------------------------- filters */}
      <Reveal delay={0.1}>
        <div className="mt-12 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
          {filters.map((filter) => {
            const isActive = filter === active;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(filter)}
                className={`relative cursor-pointer rounded-full px-4 py-2.5 text-sm transition-colors duration-200 ${
                  isActive ? "text-bg" : "text-muted hover:text-ink"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ duration: 0.4, ease: EASE }}
                  />
                ) : null}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={0.16}>
        <p className="mt-5 text-sm text-muted">{caption}</p>
      </Reveal>

      {/* --------------------------------------------------------- grid */}
      <motion.ul
        layout={!reduce}
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => (
            <motion.li
              key={project.name}
              layout={!reduce}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: EASE, delay: reduce ? 0 : i * 0.035 }}
            >
              <ScrollScale>
                <ProjectCard project={project} />
              </ScrollScale>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}

function ProjectCard({ project }: { project: Tagged }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="group flex h-full flex-col rounded-3xl border border-line bg-bg-elev/70 p-5 backdrop-blur-md transition-colors duration-300 hover:border-accent/40"
    >
      <ProjectCover name={project.name} image={project.image} className="mb-6" />

      <div className="flex items-start justify-between gap-4">
        <span className="rounded-full border border-line bg-bg px-3 py-1 text-[11px] text-muted">
          {project.category}
        </span>
        <span
          aria-hidden="true"
          className="text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </span>
      </div>

      <h3 className="u-display mt-5 text-2xl">{project.name}</h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.blurb}</p>

      <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
        {project.tags.map((tag) => (
          <li key={tag} className="text-[11px] text-ink-soft">
            <span className="rounded-md bg-bg-inset px-2 py-1">{tag}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
