"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import { ActionLink, DownloadIcon } from "./ui/button";
import { EASE, Reveal } from "./ui/motion-primitives";

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], ["30%", "-10%"]);

  const year = new Date().getFullYear();

  return (
    <footer id="contact" ref={ref} className="relative overflow-hidden border-t border-line">
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: glowY }}
        className="pointer-events-none absolute bottom-0 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full opacity-50 blur-[120px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--accent) 24%, transparent), transparent 70%)",
          }}
        />
      </motion.div>

      <div className="u-container relative py-24 md:py-32">
        <div className="text-center">
          <Reveal>
            <span className="u-eyebrow inline-flex items-center gap-2.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Contact
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="u-display mx-auto mt-6 max-w-3xl text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
              Let&rsquo;s build your next{" "}
              <span className="u-serif text-muted">iOS app</span>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-muted md:text-lg">
              Open to senior iOS roles, contract work and interesting product problems.
              Tell me what you&rsquo;re building — I usually reply the same day.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-11 flex flex-wrap items-center justify-center gap-3">
              <ActionLink href={`mailto:${profile.email}`}>
                {profile.email}
              </ActionLink>
              <ActionLink
                href={profile.cv}
                variant="outline"
                icon={<DownloadIcon />}
                external
                download
              >
                Download CV
              </ActionLink>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <a
              href={`tel:${profile.phoneHref}`}
              className="u-link mt-8 inline-block cursor-pointer text-sm text-muted hover:text-ink"
            >
              {profile.phone}
            </a>
          </Reveal>
        </div>

        {/* ------------------------------------------------------ footer */}
        <div className="mt-24 border-t border-line pt-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-[13px] font-semibold text-bg">
                MY
              </span>
              <div>
                <p className="text-sm font-medium">{profile.name}</p>
                <p className="text-xs text-muted">
                  {profile.role} · {profile.location}
                </p>
              </div>
            </div>

            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="u-link cursor-pointer text-sm text-muted hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-10 border-t border-line pt-8 text-xs text-muted">
            <p>
              &copy; {year} {profile.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}

/** Appears once the visitor is a screen or so down the page. */
function BackToTop() {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 800));

  return (
    <AnimatePresence>
      {show ? (
        <motion.a
          href="#top"
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={reduce ? undefined : { y: -3 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="fixed bottom-6 right-6 z-40 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-bg-elev text-ink shadow-[var(--shadow)] transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
