"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  type MotionStyle,
} from "framer-motion";
import { useCallback, useRef, type ReactNode } from "react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** How far the element is allowed to travel toward the pointer, in px. */
  strength?: number;
  /** Extra hit area around the element where the pull begins, in px. */
  radius?: number;
};

/**
 * Pulls its child toward the pointer as it approaches, then springs home.
 *
 * The pull is proportional to distance from centre and clamped to `strength`,
 * so it reads as attraction rather than the element chasing the cursor. Inner
 * content moves at ~40% of the wrapper for a subtle parallax between the button
 * surface and its label.
 */
export function Magnetic({
  children,
  className,
  strength = 14,
  radius = 90,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 260, damping: 18, mass: 0.6 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el || reduce) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const reach = Math.max(rect.width, rect.height) / 2 + radius;
      const pull = Math.min(dist / reach, 1);
      x.set((dx / (dist || 1)) * pull * strength);
      y.set((dy / (dist || 1)) * pull * strength);
    },
    [radius, strength, reduce, x, y],
  );

  const reset = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  // Reduced motion: render a plain wrapper, no listeners, no transforms.
  if (reduce) return <div className={className}>{children}</div>;

  const style: MotionStyle = { x: sx, y: sy };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      <motion.div style={{ x: sx, y: sy, scale: 1 }} className="[transform:translateZ(0)]">
        {children}
      </motion.div>
    </motion.div>
  );
}
