"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=85&fit=crop",
    alt: "APEX Gym Floor",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=85&fit=crop",
    alt: "Personal Training Session",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=85&fit=crop",
    alt: "Group Class in Action",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=85&fit=crop",
    alt: "Olympic Lifting",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1599058917765-a780efa2d421?w=600&q=85&fit=crop",
    alt: "Functional Training",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=85&fit=crop",
    alt: "Strength Training",
    span: "col-span-1 row-span-1",
  },
];

export function GallerySection() {
  return (
    <section className="bg-apex-dark py-24 md:py-36 overflow-hidden">
      <div className="container-apex">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <SectionHeader
            label="Inside APEX"
            title={`THE\nFACILITY`}
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/gallery"
              className="label-text text-[10px] text-apex-gold hover:text-apex-gold-light transition-colors duration-200 flex items-center gap-2"
            >
              Full Gallery <ArrowRight size={12} />
            </Link>
          </motion.div>
        </div>

        {/* Asymmetric grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-3 grid-rows-3 gap-2 h-[480px] md:h-[640px]"
        >
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`${img.span} relative overflow-hidden group cursor-pointer`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0"
                sizes="(max-width: 768px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-apex-black/20 group-hover:bg-apex-black/0 transition-colors duration-500" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
