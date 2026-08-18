"use client";

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from "framer-motion";
import type { ReactNode } from "react";
import { ScrollReveal } from "./scroll-reveal";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* --------------------------------------------------------------- Reveal */

type RevealProps = {
  children: ReactNode;
  /** Seconds to wait before the element animates in. */
  delay?: number;
  /** Distance in px the element travels on the y axis. */
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span" | "p" | "h2" | "article";
};

/** Fades + lifts its children into view once, respecting reduced motion. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as React.ComponentType<HTMLMotionProps<"div">>;

  return (
    <Tag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------- Stagger */

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Wraps a list so each `StaggerItem` inside animates in sequence. */
export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "section";
}) {
  const Tag = motion[as] as React.ComponentType<HTMLMotionProps<"div">>;
  return (
    <Tag
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  // Scroll-scrubbed rather than variant-driven: each item tracks its own
  // position in the viewport, so the reveal keeps moving with the scroll on
  // touch devices instead of firing once and stopping. Items in the same row
  // share a position and so animate together; rows stagger naturally.
  return (
    <ScrollReveal className={className} as={as}>
      {children}
    </ScrollReveal>
  );
}

/* ------------------------------------------------------- Word-by-word */

/** Splits a line into words that rise into place one after the other. */
export function AnimatedWords({
  text,
  className,
  delay = 0,
  wordClassName,
}: {
  text: string;
  className?: string;
  delay?: number;
  wordClassName?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) return <span className={className}>{text}</span>;

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          /*
           * The mask clips the word as it rises. Display type runs a 0.95
           * line-height, so descenders (g, p, y) fall outside the box and get
           * cut — the padding gives them room, and the matching negative
           * margin keeps the line spacing unchanged.
           */
          className="inline-block overflow-hidden align-bottom pb-[0.18em] -mb-[0.18em]"
        >
          <motion.span
            className={`inline-block ${wordClassName ?? ""}`}
            /* Clears the padded box too, so no sliver shows before it rises. */
            initial={{ y: "130%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.055, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
