"use client";

import { useCallback, useEffect, useRef } from "react";
import type { TubesInstance } from "threejs-components/build/cursors/tubes1.min.js";

/** Generates `count` random hex colors, e.g. ["#1a2b3c", …]. */
export function randomColors(count: number): string[] {
  return new Array(count)
    .fill(0)
    .map(
      () =>
        "#" +
        Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, "0"),
    );
}

export type TubesCursorProps = {
  /** Colors of the tubes that trail the cursor. */
  colors?: string[];
  /** Colors of the moving point lights inside the tubes. */
  lightColors?: string[];
  /** Brightness of the point lights. */
  intensity?: number;
  /**
   * Classes for the wrapper — control position, size and z-index here. The
   * renderer measures its parent element to size the drawing buffer, so the
   * canvas is wrapped rather than positioned directly: a bare `fixed` canvas
   * parented to <body> would be sized to the whole document height.
   */
  className?: string;
  /** Re-roll the palette when the page is clicked. */
  randomizeOnClick?: boolean;
};

/**
 * WebGL tube trail that follows the pointer.
 *
 * The renderer (three.js, ~760 KB) is code-split and only fetched at runtime,
 * so it never lands in the initial bundle. It is skipped entirely on touch
 * devices — where there is no cursor to follow — and whenever the visitor asks
 * for reduced motion.
 */
export function TubesCursor({
  colors = ["#5e72e4", "#8965e0", "#f5365c"],
  lightColors = ["#21d4fd", "#b721ff", "#f4d03f", "#11cdef"],
  intensity = 200,
  className = "fixed inset-0 -z-10",
  randomizeOnClick = false,
}: TubesCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<TubesInstance | null>(null);

  useEffect(() => {
    // No pointer to follow, or the visitor prefers stillness — skip the download.
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarsePointer || reduceMotion) return;

    let cancelled = false;

    // The library reads the canvas box to size its geometry; a frame of delay
    // guarantees layout has settled, otherwise the computed radius is NaN.
    const timer = window.setTimeout(() => {
      import("threejs-components/build/cursors/tubes1.min.js")
        .then(({ default: createTubesCursor }) => {
          if (cancelled || !canvasRef.current) return;
          appRef.current = createTubesCursor(canvasRef.current, {
            tubes: { colors, lights: { intensity, colors: lightColors } },
          });
        })
        .catch((err) => {
          console.error("TubesCursor failed to load:", err);
        });
    }, 100);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      appRef.current?.dispose();
      appRef.current = null;
    };
    // Palette props are read once at init; use the imperative setters to change
    // them afterwards rather than rebuilding the whole scene.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Anything the visitor clicks to *do* something, rather than empty canvas. */
  const INTERACTIVE =
    'a, button, input, textarea, select, label, summary, [role="tab"], [role="button"], [contenteditable="true"]';

  const shuffle = useCallback((event: MouseEvent) => {
    const app = appRef.current;
    if (!app) return;

    // Only reroll on empty space — never when a link, button or filter was hit.
    const target = event.target;
    if (target instanceof Element && target.closest(INTERACTIVE)) return;

    app.tubes.setColors(randomColors(3));
    app.tubes.setLightsColors(randomColors(4));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!randomizeOnClick) return;
    window.addEventListener("click", shuffle);
    return () => window.removeEventListener("click", shuffle);
  }, [randomizeOnClick, shuffle]);

  return (
    <div aria-hidden="true" className={className}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

export default TubesCursor;
