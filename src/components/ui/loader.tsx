"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useProgress } from "@react-three/drei";
import { useEffect, useState } from "react";
import { BRAND } from "@/constants/content";
import { EASE } from "@/constants/theme";

/**
 * `useProgress` only reports progress for assets loaded through R3F's
 * loading manager (textures, GLTFs, etc). Our current scene has none of
 * those yet — the procedural car needs no async loading — so this also
 * folds in a minimum-duration timer, which both (a) gives the entrance
 * animation room to breathe and (b) keeps the loader honest once a real
 * `.glb`/HDR is added later and loading actually takes time.
 */
export function Loader() {
  const { progress, active } = useProgress();
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimeElapsed(true), 1400);
    return () => clearTimeout(timer);
  }, []);

  const done = minTimeElapsed && !active && progress >= 100;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-obsidian"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE.cinematic }}
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ duration: 1.2, ease: EASE.cinematic }}
            className="font-display text-lg text-bone"
          >
            {BRAND.name}
          </motion.span>

          <div className="mt-8 h-px w-40 overflow-hidden bg-carbon">
            <motion.div
              className="h-full bg-corsa"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          <span className="mt-4 font-mono text-[10px] tracking-[0.3em] text-bone/40">
            {String(Math.round(Math.min(progress, 100))).padStart(3, "0")}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
