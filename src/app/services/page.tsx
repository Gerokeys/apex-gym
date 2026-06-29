import type { Metadata } from "next";
import Image from "next/image";
import { services } from "@/lib/data/services";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Personal training, strength training, weight loss programmes, group classes, nutrition coaching, functional training and recovery — all under one roof in Westlands, Nairobi.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end bg-apex-black pt-20 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=85&fit=crop"
          alt="APEX Services"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-apex-black/90 via-apex-black/75 to-apex-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-apex-black via-transparent to-transparent" />
        <div className="relative z-10 container-apex pb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-apex-gold" />
            <span className="label-text text-[10px] text-apex-gold">
              What We Offer
            </span>
          </div>
          <h1 className="text-display text-7xl md:text-9xl text-apex-cream leading-[0.88]">
            SERVICES
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-apex-black py-16 border-b border-apex-border">
        <div className="container-apex max-w-3xl">
          <p className="text-apex-muted text-lg leading-relaxed">
            Every service at APEX is built on the same foundation: evidence-based
            programming, expert coaching, and a genuine commitment to your
            long-term results. We don&apos;t offer generic packages — we deliver
            precision.
          </p>
        </div>
      </section>

      {/* Services — full detail */}
      <section className="bg-apex-black">
        {services.map((service, i) => (
          <div
            key={service.id}
            id={service.id}
            className={`py-20 md:py-28 border-b border-apex-border ${
              i % 2 === 0 ? "bg-apex-black" : "bg-apex-dark"
            }`}
          >
            <div className="container-apex">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Text — alternates sides */}
                <div className={i % 2 === 0 ? "order-1" : "order-1 lg:order-2"}>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="label-text text-[10px] text-apex-gold">
                      {service.number}
                    </span>
                    <div className="h-px flex-1 bg-apex-border max-w-16" />
                  </div>
                  <h2 className="text-display text-4xl md:text-6xl text-apex-cream mb-4 leading-[0.9]">
                    {service.name.toUpperCase()}
                  </h2>
                  <p className="text-editorial text-apex-gold text-xl mb-8">
                    {service.tagline}
                  </p>
                  <p className="text-apex-muted text-base leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="mb-8">
                    <h4 className="label-text text-[10px] text-apex-muted mb-4">
                      Key Benefits
                    </h4>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <Check
                            size={13}
                            className="text-apex-gold flex-shrink-0 mt-0.5"
                          />
                          <span className="text-apex-cream text-sm">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 border border-apex-border bg-apex-surface mb-8">
                    <h4 className="label-text text-[10px] text-apex-gold mb-2">
                      Who This Is For
                    </h4>
                    <p className="text-apex-muted text-sm leading-relaxed">
                      {service.whoItIsFor}
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <Button href="/contact#trial" variant="primary">
                      Book a Free Session →
                    </Button>
                    <Button href="/contact" variant="ghost">
                      Ask a Question
                    </Button>
                  </div>
                </div>

                {/* Image */}
                <div
                  className={`relative ${
                    i % 2 === 0 ? "order-2" : "order-2 lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <Badge className="absolute top-4 left-4">{service.name}</Badge>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <CTABanner />
    </>
  );
}
