"use client";

import { useEffect, useRef } from "react";
import { CAMERA_KEYFRAMES } from "@/constants/scroll-milestones";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

function chapterForProgress(progress: number) {
  let active = CAMERA_KEYFRAMES[0]!;
  for (const kf of CAMERA_KEYFRAMES) {
    if (progress >= kf.progress) active = kf;
  }
  return active;
}

export function TelemetryRail() {
  const progressRef = useScrollProgress();
  const prefersReducedMotion = useReducedMotion();
  const fillRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef<HTMLSpanElement>(null);
  const chapterRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let raf = 0;
    let lastChapter = "";

    const tick = () => {
      const p = progressRef.current;
      if (fillRef.current) fillRef.current.style.height = `${p * 100}%`;
      if (pctRef.current) {
        pctRef.current.textContent = `${String(Math.round(p * 100)).padStart(3, "0")}`;
      }
      const active = chapterForProgress(p);
      if (active.chapter !== lastChapter) {
        lastChapter = active.chapter;
        if (indexRef.current) indexRef.current.textContent = active.index;
        if (chapterRef.current) chapterRef.current.textContent = active.chapter;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progressRef, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-4 md:right-10 md:flex"
    >
      <div className="text-right">
        <span
          ref={indexRef}
          className="block font-mono text-xs tracking-[0.2em] text-corsa"
        >
          01
        </span>
        <span
          ref={chapterRef}
          className="block font-body text-[11px] uppercase tracking-[0.25em] text-bone/70"
        >
          Repouso
        </span>
      </div>

      <div className="relative h-40 w-px overflow-hidden bg-carbon">
        <div
          ref={fillRef}
          className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-corsa to-gold"
          style={{ height: "0%" }}
        />
      </div>

      <span
        ref={pctRef}
        className="font-mono text-[10px] tracking-[0.2em] text-bone/40"
      >
        000
      </span>
    </div>
  );
}
