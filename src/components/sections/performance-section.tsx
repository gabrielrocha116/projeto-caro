"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PERFORMANCE_STATS } from "@/constants/content";
import { fadeUp, staggerChildren } from "@/animations/variants";

function AnimatedValue({ value }: { value: string }) {
  const numeric = parseFloat(value);
  const isDecimal = value.includes(".");
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 24, stiffness: 60 });
  const [display, setDisplay] = useState("0");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  useEffect(() => {
    if (inView) motionValue.set(numeric);
  }, [inView, motionValue, numeric]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      setDisplay(isDecimal ? latest.toFixed(3) : String(Math.round(latest)));
    });
  }, [spring, isDecimal]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {display}
    </span>
  );
}

export function PerformanceSection() {
  return (
    <section id="performance" className="relative bg-obsidian px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15% 0px" }}
          variants={fadeUp}
          className="mb-16 flex items-end justify-between border-b border-carbon pb-8 md:mb-24"
        >
          <h2 className="font-display text-3xl uppercase tracking-tight text-bone md:text-5xl">
            Performance
          </h2>
          <span className="hidden font-mono text-xs uppercase tracking-[0.3em] text-bone/40 md:block">
            Especificações
          </span>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          variants={staggerChildren(0.12)}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-carbon md:grid-cols-4"
        >
          {PERFORMANCE_STATS.map((stat) => (
            <motion.div
              key={stat.id}
              variants={fadeUp}
              className="group bg-obsidian px-6 py-10 transition-colors hover:bg-graphite md:px-8 md:py-14"
            >
              <p className="mb-6 font-body text-xs uppercase tracking-[0.2em] text-bone/50">
                {stat.label}
              </p>
              <p className="font-display text-4xl text-bone md:text-5xl">
                <AnimatedValue value={stat.value} />
                <span className="ml-1 text-lg text-corsa md:text-xl">
                  {stat.unit}
                </span>
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
