"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const MAGNETIC_SELECTOR = "[data-cursor-magnetic]";

export function Cursor() {
  const prefersReducedMotion = useReducedMotion();
  const isTouch = useMediaQuery("(pointer: coarse)");
  const [isHoveringMagnetic, setIsHoveringMagnetic] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 28, stiffness: 320, mass: 0.4 });
  const springY = useSpring(y, { damping: 28, stiffness: 320, mass: 0.4 });

  useEffect(() => {
    const shouldHideNativeCursor = !isTouch && !prefersReducedMotion;
    document.body.style.cursor = shouldHideNativeCursor ? "none" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [isTouch, prefersReducedMotion]);

  useEffect(() => {
    if (isTouch || prefersReducedMotion) return;

    const handleMove = (event: PointerEvent) => {
      const magnetic = (event.target as Element)?.closest?.(
        MAGNETIC_SELECTOR,
      );

      if (magnetic) {
        const rect = magnetic.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const pull = 0.35;
        x.set(cx + (event.clientX - cx) * pull);
        y.set(cy + (event.clientY - cy) * pull);
        setIsHoveringMagnetic(true);
      } else {
        x.set(event.clientX);
        y.set(event.clientY);
        setIsHoveringMagnetic(false);
      }
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [isTouch, prefersReducedMotion, x, y]);

  if (isTouch || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
      style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.div
        animate={{
          width: isHoveringMagnetic ? 56 : 14,
          height: isHoveringMagnetic ? 56 : 14,
        }}
        transition={{ type: "spring", damping: 22, stiffness: 300 }}
        className="rounded-full border border-bone bg-bone/90"
      />
    </motion.div>
  );
}
