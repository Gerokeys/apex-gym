"use client";

import { useState } from "react";
import { faqs, faqCategories } from "@/lib/data/faqs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { cn } from "@/lib/utils";
import { Plus, Minus } from "lucide-react";

export default function FAQsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const filtered = faqs.filter(
    (f) => activeCategory === "All" || f.category === activeCategory
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-apex-black pt-32 pb-20 border-b border-apex-border">
        <div className="container-apex">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-apex-gold" />
            <span className="label-text text-[10px] text-apex-gold">
              Help Centre
            </span>
          </div>
          <h1 className="text-display text-7xl md:text-9xl text-apex-cream leading-[0.88]">
            FAQS
          </h1>
        </div>
      </section>

      {/* Category tabs */}
      <section className="bg-apex-dark border-b border-apex-border sticky top-16 md:top-20 z-30">
        <div className="container-apex">
          <div className="flex gap-0 overflow-x-auto scrollbar-none">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "label-text text-[9px] px-5 py-4 border-r border-apex-border flex-shrink-0 transition-colors duration-200",
                  activeCategory === cat
                    ? "bg-apex-gold text-apex-black"
                    : "text-apex-muted hover:text-apex-cream"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-apex-black py-24">
        <div className="container-apex max-w-3xl">
          <SectionHeader
            label={`${filtered.length} Questions`}
            title="EVERYTHING YOU NEED TO KNOW"
            className="mb-12"
          />

          <div className="divide-y divide-apex-border">
            {filtered.map((faq) => (
              <div key={faq.id}>
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === faq.id ? null : faq.id)
                  }
                  className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                  aria-expanded={openFaq === faq.id}
                >
                  <div>
                    <span className="label-text text-[8px] text-apex-gold block mb-2">
                      {faq.category}
                    </span>
                    <h3
                      className={cn(
                        "text-base font-semibold transition-colors duration-200",
                        openFaq === faq.id
                          ? "text-apex-gold"
                          : "text-apex-cream group-hover:text-apex-gold"
                      )}
                    >
                      {faq.question}
                    </h3>
                  </div>
                  <div className="flex-shrink-0 mt-1">
                    {openFaq === faq.id ? (
                      <Minus
                        size={16}
                        className="text-apex-gold transition-transform duration-200"
                      />
                    ) : (
                      <Plus
                        size={16}
                        className="text-apex-muted group-hover:text-apex-gold transition-colors duration-200"
                      />
                    )}
                  </div>
                </button>

                <div
                  className={cn(
                    "overflow-hidden transition-all duration-400 ease-out",
                    openFaq === faq.id ? "max-h-96 pb-6" : "max-h-0"
                  )}
                >
                  <p className="text-apex-muted text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Still have questions */}
          <div className="mt-16 p-8 border border-apex-border bg-apex-dark text-center">
            <h3 className="text-display text-3xl text-apex-cream mb-4">
              STILL HAVE QUESTIONS?
            </h3>
            <p className="text-apex-muted text-sm mb-6">
              Our team is available Monday to Saturday, 8am to 8pm, and responds
              to WhatsApp messages within an hour.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/254700000000"
                className="label-text text-[10px] bg-apex-gold text-apex-black px-6 py-3 hover:bg-apex-gold-light transition-colors duration-200"
              >
                WhatsApp Us
              </a>
              <a
                href="/contact"
                className="label-text text-[10px] border border-apex-border text-apex-muted hover:border-apex-gold hover:text-apex-gold px-6 py-3 transition-colors duration-200"
              >
                Contact Form →
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
