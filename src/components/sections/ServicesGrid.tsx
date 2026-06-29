"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { services } from "@/lib/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight } from "lucide-react";

export function ServicesGrid() {
  return (
    <section className="bg-apex-dark py-24 md:py-36">
      <div className="container-apex">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <SectionHeader
            label="What We Offer"
            title={`SERVICES\nBUILT TO\nDELIVER`}
            className="max-w-xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              href="/services"
              className="label-text text-[10px] text-apex-gold hover:text-apex-gold-light transition-colors duration-200 flex items-center gap-2"
            >
              View All Services <ArrowRight size={12} />
            </Link>
          </motion.div>
        </div>

        {/* Service list — editorial numbered layout */}
        <div className="divide-y divide-apex-border">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={`/services#${service.id}`}
                className="group flex items-center justify-between py-6 md:py-8 gap-6 hover:bg-apex-surface/30 -mx-4 px-4 transition-colors duration-300"
              >
                <div className="flex items-start gap-6 md:gap-10 flex-1 min-w-0">
                  <span className="label-text text-[10px] text-apex-muted flex-shrink-0 mt-1 w-6">
                    {service.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-display text-2xl md:text-4xl text-apex-cream group-hover:text-apex-gold transition-colors duration-300 mb-2">
                      {service.name.toUpperCase()}
                    </h3>
                    <p className="text-apex-muted text-sm line-clamp-2 hidden md:block max-w-lg">
                      {service.tagline}
                    </p>
                  </div>
                </div>
                <div className="flex-shrink-0 flex items-center gap-4">
                  <span className="label-text text-[9px] text-apex-muted hidden lg:block">
                    {service.benefits.length} benefits
                  </span>
                  <div className="w-10 h-10 border border-apex-border group-hover:border-apex-gold flex items-center justify-center transition-colors duration-300">
                    <ArrowRight
                      size={14}
                      className="text-apex-muted group-hover:text-apex-gold transition-colors duration-300 group-hover:translate-x-0.5 transition-transform"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
