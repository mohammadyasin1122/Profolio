"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ScrollScaleProps = {
  children: ReactNode;
  className?: string;
  /** Scale at the start of the travel; it eases to 1 at rest. */
  from?: number;
  /** Vertical offset in px at the start of the travel. */
  y?: number;
};

/**
 * Scrubs a card from small-and-low to its resting size as it enters the
 * viewport, using GSAP ScrollTrigger.
 *
 * Scrubbed (not triggered) on purpose: the card tracks the scrollbar exactly,
 * which is what makes Apple-style galleries feel physical rather than "an
 * animation fired at me". Animating only transform + opacity keeps it on the
 * compositor at 60fps.
 */
export function ScrollScale({
  children,
  className,
  from = 0.9,
  y = 60,
}: ScrollScaleProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;

    let ctx: { revert: () => void } | undefined;
    // See skills.tsx — guards the strict-mode double-mount race.
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      // gsap.context scopes and reverts everything created inside it, which
      // matters under React strict mode / fast refresh.
      ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { scale: from, y, opacity: 0.35 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "top 52%",
              scrub: 0.6,
            },
          },
        );
      }, el);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [from, y]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
