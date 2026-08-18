"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  /** Travel distance in px at the start of the reveal. */
  distance?: number;
  /** Scale at the start of the reveal. */
  from?: number;
  as?: "div" | "li" | "article";
};

/**
 * Scroll-scrubbed reveal.
 *
 * Unlike a `whileInView` reveal, which fires once and finishes on its own clock,
 * this maps progress directly to scroll position — so on a phone the content
 * tracks your thumb and keeps moving the whole way up the screen. That is what
 * makes a touch device feel alive rather than static.
 *
 * The raw progress is passed through a spring so flicks and momentum scrolling
 * stay smooth instead of snapping. Only opacity and transform are animated, so
 * it stays on the compositor.
 */
export function ScrollReveal({
  children,
  className,
  distance = 48,
  from = 0.97,
  as = "div",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    // Begins just below the fold, completes around the upper third.
    offset: ["start 95%", "start 55%"],
  });

  const eased = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  const opacity = useTransform(eased, [0, 1], [0, 1]);
  const y = useTransform(eased, [0, 1], [distance, 0]);
  const scale = useTransform(eased, [0, 1], [from, 1]);

  // Cast so one ref type serves div/li/article without a union mismatch.
  const Tag = motion[as] as React.ComponentType<HTMLMotionProps<"div">>;

  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ opacity, y, scale, willChange: "transform, opacity" }}
    >
      {children}
    </Tag>
  );
}
