"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { education, languages, profile, stats } from "@/lib/data";
import { Section, SectionHeader } from "./ui/section";
import { Reveal, Stagger, StaggerItem, EASE } from "./ui/motion-primitives";

/** Counts up to `value` once the element scrolls into view. */
function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // ease-out cubic
      setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Reveal>
            <div className="mb-12 max-w-[19rem] overflow-hidden rounded-3xl border border-line">
              <Image
                src={profile.avatar}
                alt={`Portrait of ${profile.name}, ${profile.role}`}
                width={640}
                height={640}
                sizes="(max-width: 1024px) 60vw, 19rem"
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>

          <SectionHeader eyebrow="About" title="Eight years" accent="of shipping" />
          <Reveal delay={0.2}>
            <div className="mt-10 space-y-5 text-base leading-relaxed text-muted md:text-lg">
              <p>{profile.summary}</p>
              <p>
                I started in 2018 on retail apps, moved into national payment
                infrastructure at MadfooatCom, and now build the learning platform at
                Classera. Different domains, same discipline: understand the product,
                pick the architecture that fits the team, then make the release boring.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-bg-elev p-6">
                <p className="u-eyebrow">Education</p>
                <p className="mt-3 text-base font-medium">{education.degree}</p>
                <p className="mt-1.5 text-sm text-muted">
                  {education.school}
                  <br />
                  {education.location} · {education.period}
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-bg-elev p-6">
                <p className="u-eyebrow">Languages</p>
                <ul className="mt-4 space-y-4">
                  {languages.map((lang) => (
                    <li key={lang.name}>
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="font-medium">{lang.name}</span>
                        <span className="text-xs text-muted">{lang.level}</span>
                      </div>
                      <div
                        className="mt-2 h-1 w-full overflow-hidden rounded-full bg-bg-inset"
                        role="presentation"
                      >
                        <motion.div
                          className="h-full rounded-full bg-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${lang.value}%` }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{ duration: 1, ease: EASE, delay: 0.15 }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ------------------------------------------------------- stats */}
        <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line">
          {stats.map((stat) => {
            const numeric = parseInt(stat.value, 10);
            const suffix = stat.value.replace(/[0-9]/g, "");
            return (
              <StaggerItem
                key={stat.label}
                className="group flex min-h-[11rem] flex-col justify-between bg-bg-elev p-7 transition-colors duration-300 hover:bg-bg-inset sm:p-10"
              >
                <p className="u-display text-5xl text-ink sm:text-6xl lg:text-7xl">
                  <CountUp value={numeric} suffix={suffix} />
                </p>
                <p className="mt-6 text-sm leading-snug text-muted">{stat.label}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Section>
  );
}
