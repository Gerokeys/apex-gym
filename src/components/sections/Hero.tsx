"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-end overflow-hidden bg-apex-black"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=85&fit=crop"
          alt="APEX Performance Club — Nairobi"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-apex-black via-apex-black/85 to-apex-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-apex-black/60 via-transparent to-apex-black/20" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 container-apex pb-20 md:pb-28 pt-40"
      >
        <div className="max-w-3xl">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-px w-8 bg-apex-gold" />
            <span className="label-text text-apex-gold">
              Est. 2019 · Westlands, Nairobi
            </span>
          </motion.div>

          {/* Headline */}
          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-display text-[clamp(5rem,12vw,10rem)] text-apex-cream leading-[0.88]"
            >
              WHERE
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="text-display text-[clamp(5rem,12vw,10rem)] text-apex-gold leading-[0.88]"
            >
              STRENGTH
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
              className="text-display text-[clamp(5rem,12vw,10rem)] text-apex-cream leading-[0.88]"
            >
              MEETS
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-10">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
              className="text-display text-[clamp(5rem,12vw,10rem)] text-apex-cream leading-[0.88]"
            >
              PURPOSE
            </motion.h1>
          </div>

          {/* Subtext + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row gap-6 md:items-end"
          >
            <p className="text-apex-cream/70 text-base md:text-lg leading-relaxed max-w-md">
              Nairobi&apos;s premier performance club. Expert coaching,
              world-class facilities, and a community built for those who refuse
              to settle.
            </p>
            <div className="flex items-center gap-4 flex-shrink-0">
              <Button href="/membership" size="lg" variant="primary">
                Join Now →
              </Button>
              <Button href="/contact#trial" size="lg" variant="ghost">
                Free Trial
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="mt-20 pt-8 border-t border-apex-border/50 grid grid-cols-3 md:grid-cols-5 gap-8 max-w-2xl"
        >
          {[
            { value: "1,200+", label: "Active Members" },
            { value: "6", label: "Expert Trainers" },
            { value: "20+", label: "Weekly Classes" },
            { value: "150+", label: "Equipment Pieces" },
            { value: "5★", label: "Member Rating" },
          ].map((stat, i) => (
            <div key={i} className="col-span-1">
              <div className="text-display text-2xl md:text-3xl text-apex-cream mb-1">
                {stat.value}
              </div>
              <div className="label-text text-[9px] text-apex-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2"
      >
        <span className="label-text text-[9px] text-apex-muted [writing-mode:vertical-rl]">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-apex-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
