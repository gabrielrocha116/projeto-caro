"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { GALLERY_ITEMS } from "@/constants/content";
import { fadeUp, staggerChildren } from "@/animations/variants";
import type { GalleryItem } from "@/types";

function GalleryCard({ item }: { item: GalleryItem }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), {
    damping: 20,
    stiffness: 200,
  });
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), {
    damping: 20,
    stiffness: 200,
  });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width);
    y.set((event.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      variants={fadeUp}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-carbon"
    >
      <div
        aria-hidden
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
        style={{
          background: `radial-gradient(120% 120% at 30% 20%, hsl(${item.hue} 70% 22%) 0%, hsl(${item.hue} 40% 8%) 45%, #0a0a0b 100%)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
      <div className="relative flex h-full flex-col justify-end p-7">
        <h3 className="font-display text-2xl uppercase tracking-tight text-bone">
          {item.title}
        </h3>
        <p className="mt-2 font-body text-sm text-bone/60">{item.caption}</p>
      </div>
    </motion.div>
  );
}

export function GallerySection() {
  return (
    <section id="galeria" className="relative bg-obsidian px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15% 0px" }}
          variants={fadeUp}
          className="mb-16 md:mb-24"
        >
          <span
            id="design"
            className="mb-3 block font-mono text-xs uppercase tracking-[0.3em] text-corsa"
          >
            Design
          </span>
          <h2 className="max-w-2xl font-display text-3xl uppercase tracking-tight text-bone md:text-5xl">
            Cada detalhe, uma decisão de engenharia
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          variants={staggerChildren(0.1)}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {GALLERY_ITEMS.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
