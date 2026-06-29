import type { Metadata } from "next";
import { membershipPlans, membershipPerks } from "@/lib/data/membership";
import { faqs } from "@/lib/data/faqs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";
import { formatKES } from "@/lib/utils";
import { Check, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "Flexible gym membership plans starting from KES 4,500/month. No lock-in contracts. Personal training, group classes, and nutrition coaching included at various tiers.",
};

const comparisonFeatures = [
  { feature: "Gym Floor Access", starter: true, performance: true, elite: true },
  { feature: "Cardio Equipment", starter: true, performance: true, elite: true },
  { feature: "Group Classes", starter: "2/week", performance: "Unlimited", elite: "Unlimited" },
  { feature: "Personal Training", starter: false, performance: "2/month", elite: "8/month" },
  { feature: "Nutrition Check-In", starter: false, performance: "Monthly", elite: "Weekly" },
  { feature: "Body Composition Scan", starter: false, performance: true, elite: true },
  { feature: "Recovery Suite", starter: false, performance: true, elite: "Unlimited" },
  { feature: "Guest Passes", starter: false, performance: "2/month", elite: "Unlimited" },
  { feature: "Towel Service", starter: true, performance: true, elite: true },
  { feature: "Locker Assignment", starter: false, performance: false, elite: true },
  { feature: "24/7 Access", starter: false, performance: false, elite: true },
  { feature: "Dedicated Coach", starter: false, performance: false, elite: true },
];

const membershipFaqs = faqs.filter((f) => f.category === "Membership");

export default function MembershipPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-apex-black pt-32 pb-20 border-b border-apex-border">
        <div className="container-apex">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-apex-gold" />
            <span className="label-text text-[10px] text-apex-gold">
              Membership Plans
            </span>
          </div>
          <h1 className="text-display text-7xl md:text-9xl text-apex-cream leading-[0.88] max-w-3xl mb-8">
            INVEST IN
            <br />
            <span className="text-apex-gold">YOURSELF</span>
          </h1>
          <p className="text-apex-muted text-lg leading-relaxed max-w-2xl">
            Three tiers, zero lock-ins. Whether you&apos;re just starting out or
            training at elite level, we have a plan that meets you where you are
            and takes you further.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="bg-apex-dark py-24">
        <div className="container-apex">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:divide-x divide-apex-border">
            {membershipPlans.map((plan, i) => (
              <div
                key={plan.id}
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
                  <h3 className="text-display text-4xl text-apex-cream mb-2">
                    {plan.name.toUpperCase()}
                  </h3>
                  <p className="label-text text-[10px] text-apex-muted mb-6">
                    {plan.tagline}
                  </p>
                  <div className="flex items-end gap-2">
                    <span
                      className={`text-display text-6xl ${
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
              </div>
            ))}
          </div>
          <p className="text-center text-apex-muted text-sm mt-6">
            Annual plans available at up to 20% savings. Joining fee: KES 2,500 (waived on promotions).
          </p>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-apex-black py-24">
        <div className="container-apex">
          <SectionHeader
            label="Compare Plans"
            title="WHAT'S INCLUDED"
            className="mb-12"
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-apex-border">
                  <th className="text-left text-apex-muted label-text text-[9px] pb-4 pr-8 w-1/2">
                    Feature
                  </th>
                  {membershipPlans.map((plan) => (
                    <th
                      key={plan.id}
                      className={`text-center pb-4 px-4 label-text text-[10px] ${
                        plan.featured ? "text-apex-gold" : "text-apex-muted"
                      }`}
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-apex-border">
                {comparisonFeatures.map((row) => (
                  <tr key={row.feature} className="hover:bg-apex-surface/30 transition-colors">
                    <td className="py-4 pr-8 text-apex-cream text-sm">
                      {row.feature}
                    </td>
                    {[row.starter, row.performance, row.elite].map((val, i) => (
                      <td key={i} className="py-4 px-4 text-center">
                        {val === true ? (
                          <Check
                            size={14}
                            className="mx-auto text-apex-gold"
                          />
                        ) : val === false ? (
                          <X size={14} className="mx-auto text-apex-border" />
                        ) : (
                          <span className="text-apex-muted text-xs">{val}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="bg-apex-dark py-24">
        <div className="container-apex">
          <SectionHeader
            label="Member Benefits"
            title="WHY APEX"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {membershipPerks.map((perk, i) => (
              <div key={i} className="flex gap-5 p-6 border border-apex-border bg-apex-surface hover:border-apex-gold/50 transition-colors duration-300">
                <div className="w-8 h-8 bg-apex-gold flex-shrink-0 flex items-center justify-center mt-0.5">
                  <Check size={14} className="text-apex-black" />
                </div>
                <div>
                  <h4 className="text-apex-cream font-semibold text-sm mb-2">
                    {perk.title}
                  </h4>
                  <p className="text-apex-muted text-sm leading-relaxed">
                    {perk.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-apex-black py-24">
        <div className="container-apex max-w-3xl">
          <SectionHeader
            label="Questions"
            title="MEMBERSHIP FAQS"
            className="mb-12"
          />
          <div className="divide-y divide-apex-border">
            {membershipFaqs.map((faq) => (
              <div key={faq.id} className="py-6">
                <h4 className="text-apex-cream font-semibold text-base mb-3">
                  {faq.question}
                </h4>
                <p className="text-apex-muted text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex gap-4">
            <Button href="/faqs" variant="outline">
              All FAQs
            </Button>
            <Button href="/contact" variant="ghost">
              Ask Us Anything
            </Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
