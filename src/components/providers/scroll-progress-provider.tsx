"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ScrollProgressContext,
  type ScrollProgressRef,
} from "@/hooks/use-scroll-progress";

gsap.registerPlugin(ScrollTrigger);

interface ScrollProgressProviderProps {
  /** The tall scroll track whose height defines 0→1 progress. Pinning itself is handled by CSS `position: sticky` on the visual layer, not by GSAP — this ref is only used to compute progress. */
  trackRef: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export function ScrollProgressProvider({
  trackRef,
  children,
}: ScrollProgressProviderProps) {
  const progressRef: ScrollProgressRef = useRef(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    return () => trigger.kill();
  }, [trackRef]);

  return (
    <ScrollProgressContext.Provider value={progressRef}>
      {children}
    </ScrollProgressContext.Provider>
  );
}
