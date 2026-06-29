import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Stats } from "@/components/sections/Stats";
import { FeaturedTrainers } from "@/components/sections/FeaturedTrainers";
import { MembershipSection } from "@/components/sections/MembershipSection";
import { TestimonialsSection } from "@/components/sections/Testimonials";
import { GallerySection } from "@/components/sections/GallerySection";
import { CTABanner } from "@/components/sections/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <ServicesGrid />
      <Stats />
      <FeaturedTrainers />
      <MembershipSection />
      <TestimonialsSection />
      <GallerySection />
      <CTABanner />
    </>
  );
}
