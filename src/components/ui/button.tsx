"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface RippleState {
  id: number;
  x: number;
  y: number;
}

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children?: ReactNode;
  variant?: "solid" | "outline";
}

export function Button({
  children,
  className,
  variant = "solid",
  onClick,
  ...props
}: ButtonProps) {
  const [ripples, setRipples] = useState<RippleState[]>([]);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((prev) => [
      ...prev,
      { id, x: event.clientX - rect.left, y: event.clientY - rect.top },
    ]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 700);
    onClick?.(event);
  };

  return (
    <motion.button
      type="button"
      data-cursor-magnetic
      whileTap={{ scale: 0.94 }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      onClick={handleClick}
      className={cn(
        "relative isolate overflow-hidden rounded-full px-9 py-4 font-body text-xs font-semibold uppercase tracking-[0.25em] transition-colors",
        variant === "solid"
          ? "bg-bone text-obsidian hover:bg-corsa hover:text-bone"
          : "border border-bone/40 text-bone hover:border-bone",
        className,
      )}
      {...props}
    >
      {children}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          initial={{ width: 0, height: 0, opacity: 0.4 }}
          animate={{ width: 260, height: 260, opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="pointer-events-none absolute -z-10 rounded-full bg-current"
          style={{
            left: ripple.x,
            top: ripple.y,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />
      ))}
    </motion.button>
  );
}
