"use client";

import { useMediaQuery } from "@/hooks/use-media-query";

/** Tracks `prefers-reduced-motion`, live — including if the user toggles it mid-session. */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
