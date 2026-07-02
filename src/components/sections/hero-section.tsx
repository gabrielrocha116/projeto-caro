"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ScrollProgressProvider } from "@/components/providers/scroll-progress-provider";
import { Loader } from "@/components/ui/loader";
import { TelemetryRail } from "@/components/ui/telemetry-rail";
import { HERO_COPY } from "@/constants/content";
import { EASE } from "@/constants/theme";
import { HERO_SCROLL_LENGTH_VH } from "@/constants/scroll-milestones";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const Scene = dynamic(
  () => import("@/components/three/scene").then((mod) => mod.Scene),
  { ssr: false, loading: () => null },
);

export function HeroSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative"
      style={{ height: prefersReducedMotion ? "100vh" : `${HERO_SCROLL_LENGTH_VH}vh` }}
    >
      <ScrollProgressProvider trackRef={trackRef}>
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-obsidian">
          <Loader />
          <Scene />

          {/* scrim so headline stays legible over the 3D scene regardless of what's behind it */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-obsidian/40" />

          <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-20 md:px-10 md:pb-24">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.8, ease: EASE.cinematic }}
              className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-corsa"
            >
              {HERO_COPY.eyebrow}
            </motion.p>

            <h1 className="max-w-3xl font-display text-[13vw] font-black uppercase leading-[0.92] tracking-tight text-bone sm:text-6xl md:text-7xl lg:text-8xl">
              {HERO_COPY.headline.split("\n").map((line, i) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 1.8 + i * 0.12,
                    duration: 1,
                    ease: EASE.cinematic,
                  }}
                  className="block overflow-hidden"
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            {!prefersReducedMotion && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.6, duration: 1 }}
                className="mt-10 flex items-center gap-3"
              >
                <span className="h-8 w-px animate-pulse bg-bone/40" />
                <span className="font-body text-[11px] uppercase tracking-[0.3em] text-bone/50">
                  {HERO_COPY.scrollHint}
                </span>
              </motion.div>
            )}
          </div>

          <TelemetryRail />
        </div>
      </ScrollProgressProvider>
    </section>
  );
}
