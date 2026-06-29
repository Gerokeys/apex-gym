"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Introduction() {
  return (
    <section className="bg-apex-black py-24 md:py-36 overflow-hidden">
      <div className="container-apex">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[3/4] max-w-sm mx-auto lg:mx-0">
              <Image
                src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=85&fit=crop"
                alt="Training at APEX"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Floating accent */}
              <div className="absolute -right-6 -bottom-6 w-48 h-48 border border-apex-gold/30" />
              <div className="absolute -right-3 -bottom-3 w-48 h-48 border border-apex-gold/10" />
            </div>

            {/* Stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -right-4 top-1/3 bg-apex-gold p-6 w-36"
            >
              <div className="text-display text-4xl text-apex-black">7+</div>
              <div className="label-text text-[9px] text-apex-black/70 mt-1">
                Years Transforming Nairobi
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-apex-gold" />
              <span className="label-text text-[10px] text-apex-gold">
                Our Story
              </span>
            </div>

            <h2 className="text-display text-5xl md:text-6xl lg:text-7xl text-apex-cream mb-8 leading-[0.9]">
              NOT JUST
              <br />
              <span className="text-editorial text-apex-gold">a gym.</span>
              <br />
              A STANDARD.
            </h2>

            <div className="space-y-5 text-apex-muted text-base leading-relaxed mb-10">
              <p>
                APEX was founded in 2019 with a single conviction: Nairobi
                deserved a world-class training environment built around evidence,
                expertise, and relentless excellence.
              </p>
              <p>
                We are not a franchise. We are not a commodity gym. Every
                programme, every session, every interaction is designed with
                intention — because we believe the quality of your coaching
                directly determines the quality of your results.
              </p>
              <p>
                Over 1,200 members have passed through our doors. Some came to
                lose weight. Some to build strength. Some simply to reclaim their
                energy after years of neglect. All of them found more than they
                expected.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/about" variant="outline">
                Our Full Story
              </Button>
              <Button href="/contact#trial" variant="ghost">
                Book a Free Visit
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
