"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section className="relative py-32 overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1920&q=85&fit=crop"
        alt="Train at APEX"
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-apex-black/75" />

      <div className="relative z-10 container-apex text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-apex-gold" />
            <span className="label-text text-[10px] text-apex-gold">
              Start Today
            </span>
            <div className="h-px w-12 bg-apex-gold" />
          </div>

          <h2 className="text-display text-6xl md:text-8xl lg:text-[10rem] text-apex-cream leading-[0.88] mb-6">
            YOUR FIRST
            <br />
            SESSION IS{" "}
            <span className="text-apex-gold">FREE</span>
          </h2>

          <p className="text-apex-cream/70 text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed">
            No commitment. No pressure. Come experience APEX and see for
            yourself why over 1,200 Nairobians call this their second home.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact#trial" size="lg" variant="primary">
              Book Your Free Trial →
            </Button>
            <Button href="/membership" size="lg" variant="secondary">
              View Membership Plans
            </Button>
          </div>

          <p className="text-apex-muted text-sm mt-8">
            Or WhatsApp us:{" "}
            <a
              href="https://wa.me/254700000000"
              className="text-apex-gold hover:text-apex-gold-light underline underline-offset-2"
            >
              +254 700 000 000
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
