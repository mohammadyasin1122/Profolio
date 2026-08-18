"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { marqueeItems, profile } from "@/lib/data";
import { AnimatedWords, EASE } from "./ui/motion-primitives";
import { ActionLink, DownloadIcon } from "./ui/button";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Gentle parallax: the portrait drifts slower than the copy.
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div id="top" ref={ref} className="relative overflow-hidden pt-[4.5rem]">
      {/* keeps the copy readable wherever the tubes pass behind it */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080a] via-[#08080a]/70 to-transparent"
      />

      <div className="u-container relative z-10 pb-16 pt-14 md:pb-24 md:pt-20 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* ------------------------------------------------------ copy */}
          <motion.div style={reduce ? undefined : { y: copyY }}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-bg-elev px-4 py-2 text-xs text-muted"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for new iOS work
            </motion.div>

            <h1 className="u-display mt-7 text-[3.25rem] leading-[0.92] sm:text-7xl lg:text-[5.5rem]">
              <AnimatedWords text="Mohammad" delay={0.2} />
              <br />
              <AnimatedWords text="Yasin" delay={0.3} />
              <br />
              <span className="u-serif text-muted">
                <AnimatedWords text="Sr.iOS Developer" delay={0.42} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
              className="mt-8 max-w-lg text-base leading-relaxed text-muted md:text-lg"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.82 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <ActionLink href="#projects">View selected work</ActionLink>
              <ActionLink
                href={profile.cv}
                variant="outline"
                icon={<DownloadIcon />}
                external
                download
              >
                Download CV
              </ActionLink>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.95 }}
              className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-8"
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

          {/* --------------------------------------------------- portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
            style={reduce ? undefined : { y: portraitY }}
            className="relative mx-auto w-full max-w-sm lg:max-w-none"
          >
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line bg-bg-inset shadow-[var(--shadow)]">
              <Image
                src={profile.avatar}
                alt={`Portrait of ${profile.name}, ${profile.role}`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* floating credential card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
              className="absolute -bottom-4 left-2 rounded-2xl border border-line bg-bg-elev px-4 py-3 shadow-[var(--shadow)] sm:-bottom-5 sm:-left-8 sm:px-5 sm:py-4"
            >
              <p className="u-display text-2xl sm:text-3xl">8+</p>
              <p className="mt-1 text-[11px] text-muted sm:text-xs">
                Years of iOS Engineering
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1 }}
              className="absolute right-2 top-5 rounded-2xl border border-line bg-bg-elev px-4 py-3 shadow-[var(--shadow)] sm:-right-6 sm:top-8 sm:px-5 sm:py-4"
            >
              <p className="u-display text-2xl sm:text-3xl">15+</p>
              <p className="mt-1 text-[11px] text-muted sm:text-xs">Apps on the App Store</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ------------------------------------------------------- marquee */}
      <motion.div
        style={reduce ? undefined : { opacity: fade }}
        className="u-marquee relative z-10 border-y border-line bg-bg-elev py-5"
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
