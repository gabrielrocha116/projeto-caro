"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CTA_COPY } from "@/constants/content";
import { fadeUp, scaleIn, staggerChildren } from "@/animations/variants";

export function CtaSection() {
  return (
    <section
      id="contato"
      className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-obsidian px-6 py-32 text-center"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 60%, rgba(200,21,46,0.12) 0%, rgba(10,10,11,0) 70%)",
        }}
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-20% 0px" }}
        variants={staggerChildren(0.15)}
        className="relative"
      >
        <motion.h2
          variants={fadeUp}
          className="mx-auto max-w-3xl font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl md:text-7xl"
        >
          {CTA_COPY.headline.split("\n").map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </motion.h2>

        <motion.div variants={scaleIn} className="mt-12">
          <Button variant="solid">{CTA_COPY.button}</Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
