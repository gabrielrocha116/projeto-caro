"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(query: string, callback: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

/**
 * Reads a media query via `useSyncExternalStore` rather than
 * `useState` + `useEffect`. This is the pattern React's own docs now
 * recommend for "subscribe to an external browser API" hooks — it avoids
 * the extra render pass that calling `setState` inside an effect body
 * causes, and it has a well-defined, mismatch-free server snapshot.
 */
export function useMediaQuery(query: string): boolean {
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [
    query,
  ]);
  const subscribeToQuery = useCallback(
    (callback: () => void) => subscribe(query, callback),
    [query],
  );

  return useSyncExternalStore(subscribeToQuery, getSnapshot, () => false);
}
