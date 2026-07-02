"use client";

import { useState } from "react";
import type { DeviceTier } from "@/types";

interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;
}

function detectTier(): DeviceTier {
  if (typeof window === "undefined") return "medium";

  const nav = navigator as NavigatorWithMemory;
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isSmallViewport = window.innerWidth < 768;

  if ((isCoarsePointer && isSmallViewport) || cores <= 4 || memory <= 4) {
    return "low";
  }
  if (cores <= 8 || memory <= 8) {
    return "medium";
  }
  return "high";
}

/**
 * Cheap, synchronous-enough heuristic for scene quality. Not a substitute
 * for a real runtime FPS monitor in a production build, but good enough to
 * pick a sane starting tier before the first frame renders.
 *
 * Safe to compute eagerly (lazy `useState` initializer, no effect) because
 * this hook is only ever used inside `Scene`, which is dynamically
 * imported with `ssr: false` — its very first render already happens in
 * the browser, so there is no server-rendered snapshot to mismatch.
 */
export function useDeviceTier(): DeviceTier {
  const [tier] = useState<DeviceTier>(() => detectTier());
  return tier;
}
