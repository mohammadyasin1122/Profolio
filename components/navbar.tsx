"use client";

import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import { EASE } from "./ui/motion-primitives";

export function Navbar() {
  /** Any scroll at all — the bar needs a background so content can't show through. */
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  // Transparent only at the very top, where nothing can be underneath it yet.
  const barClass =
    scrolled && !open
      ? "border-b border-line bg-bg/85 backdrop-blur-xl"
      : "border-b border-transparent bg-transparent";

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className={`transition-all duration-300 ${barClass}`}>
          <nav
            className="u-container flex h-[4.5rem] items-center justify-between gap-6"
            aria-label="Primary"
          >
            <a
              href="#top"
              className="group flex items-center gap-3"
              aria-label={`${profile.name} — home`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-[13px] font-semibold text-bg transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-ink">
                MY
              </span>
              <span className="hidden text-sm font-medium tracking-tight sm:block">
                {profile.name}
              </span>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="cursor-pointer rounded-full px-4 py-2 text-sm text-muted transition-colors duration-200 hover:bg-bg-inset hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2.5">
              <a
                href="#contact"
                className="hidden cursor-pointer rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-colors duration-200 hover:bg-accent hover:text-accent-ink sm:inline-flex"
              >
                Let&rsquo;s talk
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line text-ink transition-colors duration-200 hover:bg-bg-inset lg:hidden"
              >
                <span className="relative block h-3 w-4">
                  <span
                    className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-300 ${
                      open ? "top-1.5 rotate-45" : "top-0.5"
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-300 ${
                      open ? "top-1.5 -rotate-45" : "top-2.5"
                    }`}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-[45] bg-bg lg:hidden"
          >
            <div className="u-container flex h-full flex-col justify-center gap-2 pt-20">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06 * i, ease: EASE }}
                  className="u-display cursor-pointer border-b border-line py-5 text-4xl text-ink transition-colors duration-200 hover:text-accent"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={`mailto:${profile.email}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42, ease: EASE }}
                className="mt-8 cursor-pointer text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
              >
                {profile.email}
              </motion.a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
