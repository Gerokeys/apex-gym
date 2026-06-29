import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABanner } from "@/components/sections/CTABanner";
import { GalleryContent } from "@/components/sections/GalleryContent";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Take a visual tour of APEX Performance Club — our facility, group classes, training sessions, and community moments.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-apex-black pt-32 pb-20 border-b border-apex-border">
        <div className="container-apex">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-apex-gold" />
            <span className="label-text text-[10px] text-apex-gold">
              Inside APEX
            </span>
          </div>
          <h1 className="text-display text-7xl md:text-9xl text-apex-cream leading-[0.88]">
            GALLERY
          </h1>
        </div>
      </section>

      {/* Interactive gallery with filter */}
      <GalleryContent />

      {/* CTA */}
      <section className="bg-apex-dark py-20">
        <div className="container-apex text-center">
          <SectionHeader
            label="Come See It In Person"
            title="THE PHOTOS DON'T DO IT JUSTICE"
            subtitle="Book a free facility tour and experience APEX for yourself."
            align="center"
            className="mx-auto mb-10"
          />
          <a
            href="/contact#trial"
            className="label-text text-[10px] bg-apex-gold text-apex-black px-8 py-4 hover:bg-apex-gold-light transition-colors duration-300 inline-block"
          >
            Book a Free Tour →
          </a>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
