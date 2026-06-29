import type { Metadata } from "next";
import Image from "next/image";
import { trainers } from "@/lib/data/trainers";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Our Trainers",
  description:
    "Meet the APEX coaching team — six specialist trainers with internationally recognised qualifications and a combined 50+ years of coaching experience.",
};

export default function TrainersPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-apex-black pt-32 pb-20 border-b border-apex-border">
        <div className="container-apex">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-apex-gold" />
            <span className="label-text text-[10px] text-apex-gold">
              The Team
            </span>
          </div>
          <h1 className="text-display text-7xl md:text-9xl text-apex-cream leading-[0.88] mb-8">
            YOUR
            <br />
            <span className="text-apex-gold">COACHES</span>
          </h1>
          <p className="text-apex-muted text-lg max-w-2xl leading-relaxed">
            Every APEX trainer holds internationally recognised certifications,
            a minimum of 5 years of professional coaching experience, and a
            genuine investment in your success.
          </p>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="bg-apex-black py-24">
        <div className="container-apex">
          <div className="space-y-0">
            {trainers.map((trainer, i) => (
              <div
                key={trainer.id}
                id={trainer.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-0 border-b border-apex-border ${
                  i % 2 === 0 ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Image */}
                <div
                  className={`relative aspect-[4/3] overflow-hidden group ${
                    i % 2 === 0 ? "" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-apex-black/60 to-transparent" />
                  {trainer.instagram && (
                    <div className="absolute bottom-4 left-4">
                      <span className="label-text text-[9px] text-apex-cream/80 bg-apex-black/60 px-3 py-1.5">
                        {trainer.instagram}
                      </span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div
                  className={`p-10 lg:p-16 flex flex-col justify-center ${
                    i % 2 === 0 ? "" : "lg:order-1"
                  } ${i % 2 === 0 ? "bg-apex-dark" : "bg-apex-surface"}`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="label-text text-[10px] text-apex-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="h-px flex-1 bg-apex-border max-w-10" />
                  </div>
                  <h2 className="text-display text-4xl md:text-5xl text-apex-cream mb-2 leading-tight">
                    {trainer.name.toUpperCase()}
                  </h2>
                  <p className="label-text text-[10px] text-apex-gold mb-6">
                    {trainer.role}
                  </p>
                  <p className="text-apex-muted text-base leading-relaxed mb-8">
                    {trainer.bio}
                  </p>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div>
                      <h4 className="label-text text-[9px] text-apex-muted mb-3">
                        Specialties
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {trainer.specialties.map((s) => (
                          <Badge key={s} variant="gold" className="text-[8px]">
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="label-text text-[9px] text-apex-muted mb-3">
                        Experience
                      </h4>
                      <span className="text-display text-3xl text-apex-cream">
                        {trainer.experience}
                      </span>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="label-text text-[9px] text-apex-muted mb-3">
                      Qualifications
                    </h4>
                    <ul className="space-y-1.5">
                      {trainer.qualifications.map((q, j) => (
                        <li
                          key={j}
                          className="text-apex-muted text-xs flex items-start gap-2"
                        >
                          <span className="text-apex-gold mt-0.5">—</span>
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button href="/contact#training" variant="outline" size="sm">
                    Book a Session with {trainer.name.split(" ")[0]} →
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team commitment */}
      <section className="bg-apex-dark py-24">
        <div className="container-apex">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeader
              label="Our Standard"
              title="COACHING THAT GOES BEYOND THE SESSION"
              subtitle="Every APEX coach is committed to ongoing education, maintaining professional certifications, and staying at the cutting edge of performance science."
              align="center"
              className="mb-12 mx-auto"
            />
            <div className="grid grid-cols-3 gap-8 mb-12">
              {[
                { value: "50+", label: "Combined Years Experience" },
                { value: "24+", label: "Active Certifications" },
                { value: "100%", label: "Internationally Qualified" },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-display text-4xl text-apex-gold mb-1">
                    {stat.value}
                  </div>
                  <div className="label-text text-[9px] text-apex-muted">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <Button href="/contact#trial" variant="primary" size="lg">
              Meet the Team In Person →
            </Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
