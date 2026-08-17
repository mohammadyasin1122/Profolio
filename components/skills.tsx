"use client";

import { useEffect, useRef } from "react";
import { skillGroups } from "@/lib/data";
import { SectionHeader } from "./ui/section";

/**
 * Pinned skills section.
 *
 * The heading sticks while the toolkit clusters travel past it — the Apple
 * product-page pattern. Each cluster is scrubbed independently so the reveal
 * tracks the scrollbar rather than firing once, and the chips inside stagger on
 * a rotated 3D plane for depth.
 *
 * Sticking is CSS-only and applies from `lg` up; below that, and under
 * prefers-reduced-motion, it degrades to a plain stacked list.
 */
export function Skills() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = root.current;
    if (!el) return;

    let ctx: { revert: () => void } | undefined;
    let cleanupLoad: (() => void) | undefined;
    // Strict mode mounts effects twice. Setup is async, so the first cleanup can
    // run before `ctx` exists — leaving that context alive and fighting the
    // second one over the same elements, which freezes the scrub.
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // The heading is pinned with CSS `position: sticky` rather than a GSAP
        // pin. A GSAP pin injects a pin-spacer, which mutates layout after the
        // sibling triggers below have already measured their start positions —
        // leaving them frozen at their "from" values. Sticky costs nothing and
        // cannot invalidate anything.
        gsap.utils.toArray<HTMLElement>(".js-skill-group").forEach((group) => {
          gsap.fromTo(
            group,
            { opacity: 0.25, y: 70, rotateX: 12, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: group,
                start: "top 88%",
                end: "top 55%",
                scrub: 0.5,
              },
            },
          );

          gsap.fromTo(
            group.querySelectorAll(".js-skill-chip"),
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.03,
              ease: "power2.out",
              scrollTrigger: { trigger: group, start: "top 85%" },
            },
          );
        });
      }, el);

      // Fonts and the lazy WebGL canvases shift layout after first paint, so
      // positions measured at setup can be stale.
      ScrollTrigger.refresh();
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);
      cleanupLoad = () => window.removeEventListener("load", onLoad);
    })();

    return () => {
      cancelled = true;
      cleanupLoad?.();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="skills"
      ref={root}
      className="relative border-t border-line py-20 md:py-28 lg:py-36"
    >
      <div className="u-container">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              eyebrow="Toolkit"
              title="What I work"
              accent="with"
              description="The stack I reach for, grouped by the job it does."
            />
          </div>

          <div
            className="space-y-5"
            style={{ perspective: "1200px", perspectiveOrigin: "50% 30%" }}
          >
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="js-skill-group rounded-3xl border border-line bg-bg-elev/60 p-7 backdrop-blur-md transition-colors duration-300 hover:border-accent/35"
                style={{ transformStyle: "preserve-3d", willChange: "transform" }}
              >
                <h3 className="u-eyebrow text-ink">{group.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="js-skill-chip cursor-default rounded-full border border-line bg-bg px-3.5 py-1.5 text-xs text-ink-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
