"use client";

import { createContext, useContext, type MutableRefObject } from "react";

export type ScrollProgressRef = MutableRefObject<number>;

/**
 * Deliberately a ref, not `useState`. The hero timeline updates on every
 * scroll tick; routing that through React state would re-render the whole
 * component tree at up to 60fps. Consumers read `.current` inside
 * `useFrame`, which already runs every frame — no extra render needed.
 */
export const ScrollProgressContext = createContext<ScrollProgressRef | null>(
  null,
);

export function useScrollProgress(): ScrollProgressRef {
  const ctx = useContext(ScrollProgressContext);
  if (!ctx) {
    throw new Error(
      "useScrollProgress must be used within <ScrollProgressProvider>",
    );
  }
  return ctx;
}
