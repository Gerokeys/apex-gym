"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/lib/data/testimonials";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () =>
    setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  const current = testimonials[active];

  return (
    <section className="bg-apex-black py-24 md:py-36 overflow-hidden">
      <div className="container-apex">
        <div className="mb-16">
          <SectionHeader
            label="Testimonials"
            title={`REAL\nPEOPLE.\nREAL\nRESULTS.`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Large quote */}
          <div className="relative">
            <div className="absolute -top-8 -left-4 text-display text-[12rem] text-apex-gold/10 leading-none select-none pointer-events-none">
              "
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="text-apex-cream text-xl md:text-2xl leading-relaxed font-body mb-10 relative z-10">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={current.image}
                      alt={current.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-apex-cream font-semibold text-sm">
                      {current.name}
                    </div>
                    <div className="label-text text-[9px] text-apex-muted mt-0.5">
                      {current.role}
                    </div>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-apex-gold" />
                    ))}
                  </div>
                </div>

                {current.transformation && (
                  <div className="mt-8 p-5 border border-apex-border bg-apex-surface">
                    <div className="label-text text-[9px] text-apex-gold mb-4">
                      Transformation · {current.transformation.duration}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="label-text text-[9px] text-apex-muted mb-1">
                          Before
                        </div>
                        <p className="text-apex-cream text-sm">
                          {current.transformation.before}
                        </p>
                      </div>
                      <div>
                        <div className="label-text text-[9px] text-apex-muted mb-1">
                          After
                        </div>
                        <p className="text-apex-cream text-sm">
                          {current.transformation.after}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center gap-4 mt-10">
              <button
                onClick={prev}
                className="w-11 h-11 border border-apex-border flex items-center justify-center text-apex-muted hover:border-apex-gold hover:text-apex-gold transition-colors duration-200"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`transition-all duration-300 ${
                      i === active
                        ? "w-6 h-1.5 bg-apex-gold"
                        : "w-1.5 h-1.5 bg-apex-border hover:bg-apex-muted"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-11 h-11 border border-apex-border flex items-center justify-center text-apex-muted hover:border-apex-gold hover:text-apex-gold transition-colors duration-200"
                aria-label="Next testimonial"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Grid of other testimonials */}
          <div className="grid grid-cols-2 gap-4">
            {testimonials
              .filter((_, i) => i !== active)
              .slice(0, 4)
              .map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActive(testimonials.findIndex((x) => x.id === t.id))}
                  className="text-left p-5 border border-apex-border hover:border-apex-gold/50 transition-colors duration-200 bg-apex-surface group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={t.image}
                        alt={t.name}
                        fill
                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <div className="text-apex-cream text-xs font-semibold">
                        {t.name}
                      </div>
                      <div className="label-text text-[8px] text-apex-muted">
                        {t.role}
                      </div>
                    </div>
                  </div>
                  <p className="text-apex-muted text-xs leading-relaxed line-clamp-3">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </button>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
