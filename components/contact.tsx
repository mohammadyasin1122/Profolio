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
import { DownloadIcon } from "./ui/button";
import { ContactForm } from "./contact-form";
import { Magnetic } from "./ui/magnetic";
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

          <div className="mx-auto mt-14 max-w-2xl">
            <ContactForm />
          </div>

          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="u-link cursor-pointer text-muted hover:text-ink"
              >
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="u-link cursor-pointer text-muted hover:text-ink"
              >
                {profile.phone}
              </a>
              <a
                href={profile.cv}
                download
                className="u-link inline-flex cursor-pointer items-center gap-2 text-muted hover:text-ink"
              >
                <DownloadIcon />
                Download CV
              </a>
            </div>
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

            {/* Entries without a real URL are skipped rather than linking nowhere. */}
            <ul className="flex items-center gap-2.5">
              {profile.socials
                .filter((s) => s.href)
                .map((social) => (
                  <li key={social.label}>
                    <Magnetic strength={8} radius={40}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
                      >
                        <SocialIcon name={social.label} />
                      </a>
                    </Magnetic>
                  </li>
                ))}
              <li>
                <Magnetic strength={8} radius={40}>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                    className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    <SocialIcon name="Email" />
                  </a>
                </Magnetic>
              </li>
            </ul>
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

/** Minimal line icons — no icon dependency, no emoji. */
function SocialIcon({ name }: { name: string }) {
  const common = {
    width: 17,
    height: 17,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
  };
  if (name === "GitHub") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49l-.01-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
      </svg>
    );
  }
  if (name === "LinkedIn") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 9h4v12H3zM9 9h3.8v1.65h.05c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.76V21h-4v-5.66c0-1.35-.03-3.09-1.96-3.09-1.96 0-2.26 1.47-2.26 2.99V21H9z" />
      </svg>
    );
  }
  return (
    <svg
      {...common}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
