"use client";

import { motion } from "framer-motion";
import { membershipPlans } from "@/lib/data/membership";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { formatKES } from "@/lib/utils";
import { Check } from "lucide-react";

export function MembershipSection() {
  return (
    <section className="bg-apex-dark py-24 md:py-36">
      <div className="container-apex">
        <div className="text-center mb-16">
          <SectionHeader
            label="Membership"
            title={`PLANS THAT\nFIT YOUR\nAMBITION`}
            subtitle="No lock-in. No hidden fees. Just results-focused training at a price that makes sense."
            align="center"
            className="max-w-2xl"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:divide-x divide-apex-border">
          {membershipPlans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`relative p-8 md:p-10 ${
                plan.featured
                  ? "bg-apex-black ring-1 ring-apex-gold md:ring-0 md:border-x md:border-apex-gold"
                  : "bg-apex-surface"
              }`}
            >
              {plan.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="label-text text-[9px] bg-apex-gold text-apex-black px-4 py-1.5">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-display text-3xl text-apex-cream mb-2">
                  {plan.name.toUpperCase()}
                </h3>
                <p className="label-text text-[10px] text-apex-muted mb-6">
                  {plan.tagline}
                </p>
                <div className="flex items-end gap-2">
                  <span
                    className={`text-display text-5xl md:text-6xl ${
                      plan.featured ? "text-apex-gold" : "text-apex-cream"
                    }`}
                  >
                    {formatKES(plan.price)}
                  </span>
                  <span className="label-text text-[10px] text-apex-muted mb-2">
                    / {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-10">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check
                      size={14}
                      className={`flex-shrink-0 mt-0.5 ${
                        plan.featured ? "text-apex-gold" : "text-apex-muted"
                      }`}
                    />
                    <span className="text-apex-muted text-sm leading-snug">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                href="/contact#membership"
                variant={plan.featured ? "primary" : "outline"}
                className="w-full justify-center"
              >
                {plan.cta} →
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center text-apex-muted text-sm mt-8"
        >
          Annual plans available with up to 20% savings.{" "}
          <a
            href="/membership"
            className="text-apex-gold underline underline-offset-2 hover:text-apex-gold-light"
          >
            View full comparison →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
