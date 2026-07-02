"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Boots Lenis and bridges it to GSAP's ticker, which is the officially
 * recommended way to keep `ScrollTrigger` calculations correct when Lenis
 * (rather than the native scrollbar) owns the scroll position.
 *
 * Respects `prefers-reduced-motion`: smoothing is skipped entirely and the
 * browser's native scroll takes over, which also means every scroll-jacked
 * / pinned sequence downstream should have a non-janky native-scroll
 * fallback (see `HeroSection`).
 */
export function useLenis() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);
}
