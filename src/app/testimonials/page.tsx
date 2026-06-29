import type { Metadata } from "next";
import Image from "next/image";
import { testimonials } from "@/lib/data/testimonials";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Real stories from APEX Performance Club members — transformations, achievements, and honest accounts of what training at APEX is like.",
};

export default function TestimonialsPage() {
  const featured = testimonials[0];
  const rest = testimonials.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="bg-apex-black pt-32 pb-20 border-b border-apex-border">
        <div className="container-apex">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-apex-gold" />
            <span className="label-text text-[10px] text-apex-gold">
              Member Stories
            </span>
          </div>
          <h1 className="text-display text-7xl md:text-9xl text-apex-cream leading-[0.88]">
            REAL
            <br />
            <span className="text-apex-gold">RESULTS</span>
          </h1>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="bg-apex-dark py-24">
        <div className="container-apex">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-12 -left-8 text-display text-[16rem] text-apex-gold/8 leading-none select-none pointer-events-none">
                "
              </div>
              <blockquote className="relative z-10">
                <p className="text-apex-cream text-2xl md:text-3xl leading-relaxed mb-10 font-body">
                  &ldquo;{featured.quote}&rdquo;
                </p>
                <div className="flex items-center gap-5">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden">
                    <Image
                      src={featured.image}
                      alt={featured.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-apex-cream font-semibold">
                      {featured.name}
                    </div>
                    <div className="label-text text-[9px] text-apex-muted mt-0.5">
                      {featured.role}
                    </div>
                  </div>
                  <div className="ml-auto flex gap-1">
                    {Array.from({ length: featured.rating }).map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-apex-gold" />
                    ))}
                  </div>
                </div>
              </blockquote>
            </div>

            {featured.transformation && (
              <div className="p-10 border border-apex-gold/30 bg-apex-black">
                <div className="label-text text-[10px] text-apex-gold mb-8">
                  Transformation Story
                </div>
                <div className="space-y-8">
                  <div>
                    <div className="label-text text-[9px] text-apex-muted mb-2">
                      Starting Point
                    </div>
                    <p className="text-apex-cream">{featured.transformation.before}</p>
                  </div>
                  <div className="h-px bg-apex-border" />
                  <div>
                    <div className="label-text text-[9px] text-apex-muted mb-2">
                      Where They Are Now
                    </div>
                    <p className="text-apex-cream">{featured.transformation.after}</p>
                  </div>
                  <div className="h-px bg-apex-border" />
                  <div>
                    <div className="label-text text-[9px] text-apex-muted mb-2">
                      Duration
                    </div>
                    <span className="text-display text-4xl text-apex-gold">
                      {featured.transformation.duration}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-apex-black py-24">
        <div className="container-apex">
          <SectionHeader
            label="More Stories"
            title="1,200+ MEMBERS. 1,200+ STORIES."
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((t) => (
              <div
                key={t.id}
                className="p-8 border border-apex-border bg-apex-dark hover:border-apex-gold/40 transition-colors duration-300"
              >
                <div className="flex gap-0.5 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-apex-gold" />
                  ))}
                </div>
                <blockquote className="text-apex-cream text-sm leading-relaxed mb-8">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4 pt-6 border-t border-apex-border">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden">
                    <Image src={t.image} alt={t.name} fill className="object-cover grayscale" />
                  </div>
                  <div>
                    <div className="text-apex-cream text-sm font-semibold">
                      {t.name}
                    </div>
                    <div className="label-text text-[8px] text-apex-muted">
                      {t.role}
                    </div>
                  </div>
                </div>
                {t.transformation && (
                  <div className="mt-6 pt-4 border-t border-apex-border">
                    <div className="label-text text-[8px] text-apex-gold mb-2">
                      Result · {t.transformation.duration}
                    </div>
                    <p className="text-apex-muted text-xs">{t.transformation.after}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-apex-gold py-20">
        <div className="container-apex">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "4.9/5", label: "Average Member Rating" },
              { value: "94%", label: "Renewal Rate" },
              { value: "1,200+", label: "Active Members" },
              { value: "7 yrs", label: "Trusted by Nairobi" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-display text-5xl text-apex-black mb-2">
                  {stat.value}
                </div>
                <div className="label-text text-[9px] text-apex-black/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
