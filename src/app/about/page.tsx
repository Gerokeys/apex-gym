import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Stats } from "@/components/sections/Stats";
import { FeaturedTrainers } from "@/components/sections/FeaturedTrainers";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about APEX Performance Club — Nairobi's premier gym, founded in 2019 with a mission to transform lives through expert coaching and world-class facilities.",
};

const values = [
  {
    number: "01",
    title: "Evidence Over Trends",
    description:
      "Every programme we design is rooted in sports science, not social media. We invest heavily in our coaches' education so they can give you what works — not what's popular.",
  },
  {
    number: "02",
    title: "People Before Numbers",
    description:
      "We care about who you are, not just your metrics. Our coaches invest in understanding your life, your stress, your goals — because the whole person determines the whole result.",
  },
  {
    number: "03",
    title: "Excellence In Everything",
    description:
      "The quality of our equipment, the cleanliness of our facilities, the preparation of our coaches — every detail reflects our commitment to being the best in Nairobi.",
  },
  {
    number: "04",
    title: "Community With Purpose",
    description:
      "A great gym is also a community. We've built an environment where members support each other, coaches remember your name, and showing up feels good before the session even starts.",
  },
];

const milestones = [
  { year: "2019", event: "APEX opens in Westlands with 40 founding members" },
  { year: "2020", event: "Expanded to 3,000 sq ft — doubled training floor capacity" },
  { year: "2021", event: "Launched nutrition coaching programme with resident dietitian" },
  { year: "2022", event: "Reached 500 active members — won Nairobi Business Awards Best Gym" },
  { year: "2023", event: "Olympic lifting suite and recovery centre opened" },
  { year: "2024", event: "Surpassed 1,000 members, expanded group class programme" },
  { year: "2025", event: "24/7 access launched for Elite members" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden bg-apex-black pt-20">
        <Image
          src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1920&q=85&fit=crop"
          alt="APEX Performance Club"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-apex-black/90 via-apex-black/70 to-apex-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-apex-black via-transparent to-transparent" />

        <div className="relative z-10 container-apex pb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-apex-gold" />
            <span className="label-text text-[10px] text-apex-gold">
              Our Story
            </span>
          </div>
          <h1 className="text-display text-7xl md:text-9xl text-apex-cream leading-[0.88] max-w-3xl">
            BUILT WITH
            <br />
            <span className="text-apex-gold">CONVICTION</span>
          </h1>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-apex-black py-24 md:py-36">
        <div className="container-apex">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-apex-gold" />
                <span className="label-text text-[10px] text-apex-gold">
                  Who We Are
                </span>
              </div>
              <h2 className="text-display text-5xl md:text-6xl text-apex-cream mb-8 leading-[0.9]">
                NAIROBI DESERVED
                <br />
                <span className="text-editorial text-apex-gold">better.</span>
              </h2>
              <div className="space-y-5 text-apex-muted text-base leading-relaxed">
                <p>
                  APEX was born from a frustration. Our founder, Amara Osei, had
                  spent years training at Nairobi gyms that offered expensive
                  equipment but no real expertise — shiny facilities with
                  underprepared coaches and little accountability.
                </p>
                <p>
                  In 2019, she opened APEX with a different philosophy: that
                  coaching quality is the most important variable in any fitness
                  outcome. Equipment matters. Space matters. But nothing changes
                  lives like exceptional human guidance.
                </p>
                <p>
                  Today, APEX is home to 1,200+ members and a team of six
                  specialist coaches. We remain proudly independent, owner-operated,
                  and deeply invested in the success of everyone who walks through
                  our doors.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/5]">
                <Image
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=900&q=85&fit=crop"
                  alt="APEX Founder"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 border border-apex-gold/30 w-3/4 aspect-[4/5] pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-apex-dark py-24 md:py-36">
        <div className="container-apex">
          <SectionHeader
            label="Our Philosophy"
            title={`VALUES WE\nLIVE BY`}
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-apex-border">
            {values.map((value) => (
              <div key={value.number} className="bg-apex-dark p-10 hover:bg-apex-surface transition-colors duration-300">
                <span className="label-text text-[10px] text-apex-gold mb-4 block">
                  {value.number}
                </span>
                <h3 className="text-display text-3xl text-apex-cream mb-4">
                  {value.title.toUpperCase()}
                </h3>
                <p className="text-apex-muted text-base leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="bg-apex-black py-24 md:py-36">
        <div className="container-apex">
          <SectionHeader
            label="Timeline"
            title={`THE APEX\nJOURNEY`}
            className="mb-16"
          />
          <div className="max-w-2xl">
            {milestones.map((m, i) => (
              <div key={i} className="flex gap-8 pb-12 last:pb-0 relative">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-2 h-2 bg-apex-gold rounded-full mt-1.5" />
                  {i < milestones.length - 1 && (
                    <div className="flex-1 w-px bg-apex-border mt-2" />
                  )}
                </div>
                <div className="pb-2">
                  <span className="text-display text-lg text-apex-gold mb-2 block">
                    {m.year}
                  </span>
                  <p className="text-apex-muted text-base">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Stats />
      <FeaturedTrainers />

      {/* Facilities quick look */}
      <section className="bg-apex-dark py-24 md:py-36">
        <div className="container-apex">
          <SectionHeader
            label="The Space"
            title={`WORLD-CLASS\nFACILITIES`}
            subtitle="Over 5,000 sq ft of premium training space with equipment sourced from the world's leading manufacturers."
            className="mb-16"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { name: "Olympic Lifting Suite", desc: "4 platforms, full barbell inventory" },
              { name: "Strength Floor", desc: "150+ Technogym & Life Fitness pieces" },
              { name: "Functional Rig", desc: "Full-length rig with cable, pull-up, and TRX" },
              { name: "Group Studio", desc: "Air-conditioned 800 sq ft sprung floor" },
              { name: "Recovery Suite", desc: "Massage, compression & contrast therapy" },
              { name: "Nutrition Bar", desc: "In-house dietitian-designed menu" },
            ].map((facility, i) => (
              <div key={i} className="p-6 bg-apex-surface border border-apex-border hover:border-apex-gold/50 transition-colors duration-300">
                <h4 className="text-apex-cream font-semibold text-sm mb-2">
                  {facility.name}
                </h4>
                <p className="text-apex-muted text-sm">{facility.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-4">
            <Button href="/gallery" variant="outline">
              View Gallery
            </Button>
            <Button href="/contact#trial" variant="ghost">
              Book a Tour
            </Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
