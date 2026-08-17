"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * First-load curtain. Holds a black plate over the page while fonts and the
 * WebGL chunks settle, then splits away to reveal the hero — so visitors never
 * see an unstyled flash or a half-built scene.
 *
 * Scroll is locked for the duration so the reveal can't be scrolled past.
 */
export function PageReveal() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(reduce);

  useEffect(() => {
    if (reduce) return;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => setDone(true), 1500);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  useEffect(() => {
    if (!done) return;
    document.body.style.overflow = "";
    // Scroll was locked while the curtain was up, so anything that measured the
    // document during that window (ScrollTrigger especially) has bad positions.
    // Announce the unlock so they can re-measure against a scrollable page.
    window.dispatchEvent(new CustomEvent("page-reveal-done"));
  }, [done]);

  if (reduce) return null;

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          key="curtain"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#08080a]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          aria-hidden="true"
        >
          <div className="relative overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              exit={{ y: "-110%" }}
              transition={{ duration: 0.9, ease: EASE }}
              className="u-display block text-2xl tracking-[-0.03em] text-ink md:text-3xl"
            >
              {profile.name}
            </motion.span>
          </div>

          {/* progress hairline */}
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent"
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
