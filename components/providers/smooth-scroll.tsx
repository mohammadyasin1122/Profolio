"use client";

import { useEffect } from "react";

/**
 * Lenis smooth scrolling, driven by GSAP's ticker and synced to ScrollTrigger.
 *
 * Both must share one clock: if Lenis runs its own rAF while ScrollTrigger runs
 * another, pinned sections jitter by a frame. Driving Lenis from `gsap.ticker`
 * and calling `ScrollTrigger.update` on every Lenis scroll keeps them locked.
 *
 * Lenis moves real scrollTop, so `window.scrollY`, `useScroll` and the WebGL
 * scenes keep working untouched.
 */
export function SmoothScroll() {
  useEffect(() => {
    // Honour the OS setting — forced smoothing is disorienting for people who
    // have asked for reduced motion, and it hijacks their scroll speed.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup: (() => void) | undefined;

    (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.05,
        // Expo-out: quick to respond, long graceful settle.
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.6,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      // Without this, GSAP throttles after a tab is backgrounded and the first
      // frame back jumps.
      gsap.ticker.lagSmoothing(0);

      // Route in-page anchors through Lenis so nav clicks glide rather than jump.
      const onClick = (e: MouseEvent) => {
        const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
        if (!link) return;
        const href = link.getAttribute("href");
        if (!href || href === "#") return;
        const el = document.querySelector(href);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -72, duration: 1.15 });
      };
      document.addEventListener("click", onClick);

      /**
       * Re-measure every trigger once the page is genuinely scrollable and
       * settled. Triggers created while the reveal curtain held
       * `body { overflow: hidden }` measured an unscrollable document and would
       * otherwise stay frozen at their start values.
       */
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("page-reveal-done", refresh);
      window.addEventListener("load", refresh);
      // Belt and braces for a cached load where neither event arrives late
      // enough — fonts and the lazy WebGL chunks also shift layout.
      const settle = window.setTimeout(refresh, 2000);
      refresh();

      cleanup = () => {
        document.removeEventListener("click", onClick);
        window.removeEventListener("page-reveal-done", refresh);
        window.removeEventListener("load", refresh);
        window.clearTimeout(settle);
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    })().catch((err) => console.error("SmoothScroll failed:", err));

    return () => cleanup?.();
  }, []);

  return null;
}
