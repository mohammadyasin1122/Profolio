"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { marqueeItems, profile } from "@/lib/data";
import { AnimatedWords, EASE } from "./ui/motion-primitives";
import { ActionLink, DownloadIcon } from "./ui/button";
import { Magnetic } from "./ui/magnetic";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Cinematic exit: the copy lifts and dissolves as the 3D object takes over.
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const copyFade = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const marqueeFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div id="top" ref={ref} className="relative overflow-hidden">
      <div className="relative flex min-h-[100svh] flex-col justify-center pb-28 pt-[4.5rem]">
        {/* Keeps the headline readable where the glass object passes behind it. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] max-w-[110vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(8,8,10,0.93), rgba(8,8,10,0.62) 52%, transparent 80%)",
          }}
        />

        <motion.div
          style={reduce ? undefined : { y: copyY, opacity: copyFade }}
          className="u-container relative z-10 flex flex-col items-center text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-bg-elev/60 px-4 py-2 text-xs text-muted backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for new iOS work
          </motion.div>

          <h1 className="u-display mt-9 text-[clamp(3rem,10.5vw,9.5rem)] leading-[0.88] tracking-[-0.045em]">
            <AnimatedWords text="Mohammad Yasin" delay={0.2} />
            <span className="mt-2 block text-[0.5em] leading-[1.05]">
              <span className="u-serif text-muted">
                <AnimatedWords text="Sr.iOS Developer" delay={0.42} />
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: EASE, delay: 0.75 }}
            className="mt-10 max-w-xl text-balance text-base leading-relaxed text-muted md:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.88 }}
            className="mt-11 flex flex-col items-center gap-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <ActionLink href="#projects">View Projects</ActionLink>
              </Magnetic>
              <Magnetic>
                <ActionLink href="#contact" variant="outline">
                  Contact Me
                </ActionLink>
              </Magnetic>
            </div>

            {/* Kept as a quiet tertiary action so it doesn't compete with the
                two primary CTAs. */}
            <a
              href={profile.cv}
              download
              className="u-link inline-flex cursor-pointer items-center gap-2 text-xs text-muted hover:text-ink"
            >
              <DownloadIcon />
              Download CV
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 1 }}
            className="mt-16 flex flex-wrap items-start justify-center gap-x-14 gap-y-6"
          >
            {[
              { k: "Based in", v: profile.location },
              { k: "Focus", v: "Swift · SwiftUI · Objective-C" },
              { k: "Since", v: `${profile.since}` },
            ].map((item) => (
              <div key={item.k}>
                <dt className="u-eyebrow">{item.k}</dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">{item.v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          style={reduce ? undefined : { opacity: copyFade }}
          className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center"
        >
          <motion.span
            animate={reduce ? undefined : { y: [0, 7, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="u-eyebrow flex flex-col items-center gap-2.5"
          >
            Scroll
            <span className="block h-9 w-px bg-gradient-to-b from-muted to-transparent" />
          </motion.span>
        </motion.div>
      </div>

      {/* ------------------------------------------------------- marquee */}
      <motion.div
        style={reduce ? undefined : { opacity: marqueeFade }}
        className="u-marquee relative z-10 border-y border-line bg-bg-elev/70 py-5 backdrop-blur-md"
      >
        <div className="u-marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-8 whitespace-nowrap px-8 text-sm font-medium tracking-tight text-muted"
                >
                  {item}
                  <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
