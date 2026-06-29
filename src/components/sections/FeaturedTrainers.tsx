"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { trainers } from "@/lib/data/trainers";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

const featured = trainers.slice(0, 4);

export function FeaturedTrainers() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="bg-apex-black py-24 md:py-36 overflow-hidden">
      <div className="container-apex">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <SectionHeader
            label="The Team"
            title={`COACHED BY\nEXPERTS`}
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Button href="/trainers" variant="outline" size="sm">
              All Trainers <ArrowRight size={12} />
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-apex-border">
          {featured.map((trainer, i) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative group bg-apex-dark"
              onMouseEnter={() => setHovered(trainer.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <Link href={`/trainers#${trainer.id}`} className="block">
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-apex-black via-apex-black/20 to-transparent" />

                  {/* Hover overlay */}
                  <AnimatePresence>
                    {hovered === trainer.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-apex-gold/10 flex flex-col justify-center items-center p-6"
                      >
                        <div className="absolute bottom-20 left-4 right-4">
                          <div className="flex flex-wrap gap-1 mb-3">
                            {trainer.specialties.slice(0, 2).map((s) => (
                              <span
                                key={s}
                                className="label-text text-[8px] bg-apex-gold/20 text-apex-gold px-2 py-0.5"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-display text-xl md:text-2xl text-apex-cream mb-1 group-hover:text-apex-gold transition-colors duration-300">
                    {trainer.name.toUpperCase()}
                  </h3>
                  <p className="label-text text-[10px] text-apex-muted">
                    {trainer.role}
                  </p>
                  <p className="text-apex-muted text-[11px] mt-3 leading-relaxed line-clamp-2">
                    {trainer.experience} experience
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
