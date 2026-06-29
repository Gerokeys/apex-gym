"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=85&fit=crop",
    alt: "APEX Main Training Floor",
    category: "Facility",
    caption: "Main strength & conditioning floor",
  },
  {
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=85&fit=crop",
    alt: "Personal Training Session",
    category: "Training",
    caption: "One-on-one coaching in action",
  },
  {
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=85&fit=crop",
    alt: "Group Fitness Class",
    category: "Classes",
    caption: "Morning BODYPUMP session",
  },
  {
    src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=85&fit=crop",
    alt: "Olympic Lifting",
    category: "Training",
    caption: "Olympic lifting platform",
  },
  {
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=85&fit=crop",
    alt: "Barbell Training",
    category: "Training",
    caption: "Strength training essentials",
  },
  {
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=85&fit=crop",
    alt: "Functional Training Area",
    category: "Facility",
    caption: "Functional training rig",
  },
  {
    src: "https://images.unsplash.com/photo-1599058917765-a780efa2d421?w=800&q=85&fit=crop",
    alt: "Cardio Equipment",
    category: "Facility",
    caption: "Premium cardio suite",
  },
  {
    src: "https://images.unsplash.com/photo-1549476464-37392f717541?w=800&q=85&fit=crop",
    alt: "Weight Training",
    category: "Training",
    caption: "Free weights area",
  },
  {
    src: "https://images.unsplash.com/photo-1573590330099-d6c7355ec595?w=800&q=85&fit=crop",
    alt: "Recovery Suite",
    category: "Recovery",
    caption: "Recovery and regeneration centre",
  },
  {
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=85&fit=crop",
    alt: "Strength Session",
    category: "Training",
    caption: "Heavy lifting — Performance members",
  },
  {
    src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=85&fit=crop",
    alt: "Workout Session",
    category: "Training",
    caption: "Personal training — results driven",
  },
  {
    src: "https://images.unsplash.com/photo-1467217494958-3851277209ea?w=800&q=85&fit=crop",
    alt: "Cardio Training",
    category: "Classes",
    caption: "Cardio conditioning class",
  },
];

const categories = ["All", "Facility", "Training", "Classes", "Recovery"];

export function GalleryContent() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === active);

  return (
    <>
      {/* Category tabs */}
      <section className="bg-apex-dark border-b border-apex-border">
        <div className="container-apex">
          <div className="flex gap-1 overflow-x-auto py-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "label-text text-[9px] px-4 py-2 border flex-shrink-0 transition-colors duration-200",
                  active === cat
                    ? "border-apex-gold text-apex-gold"
                    : "border-apex-border text-apex-muted hover:border-apex-gold/50 hover:text-apex-cream"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-apex-black py-16">
        <div className="container-apex">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 [column-gap:0.75rem]">
            {filtered.map((item, i) => (
              <div
                key={`${item.alt}-${i}`}
                className="relative break-inside-avoid group cursor-pointer overflow-hidden mb-3"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={i % 3 === 0 ? 1000 : 600}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-apex-black/0 group-hover:bg-apex-black/50 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                  <div className="bg-apex-black/90 p-3">
                    <span className="label-text text-[8px] text-apex-gold block mb-1">
                      {item.category}
                    </span>
                    <p className="text-apex-cream text-xs">{item.caption}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
