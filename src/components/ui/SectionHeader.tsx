"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  align = "left",
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {label && (
        <div className="flex items-center gap-3 mb-5">
          {align === "left" && (
            <div className="h-px w-8 bg-apex-gold flex-shrink-0" />
          )}
          <span
            className={cn(
              "label-text",
              light ? "text-apex-muted" : "text-apex-gold"
            )}
          >
            {label}
          </span>
          {align === "center" && (
            <div className="h-px w-8 bg-apex-gold flex-shrink-0" />
          )}
        </div>
      )}
      <h2
        className={cn(
          "text-display text-5xl md:text-6xl lg:text-7xl mb-6",
          light ? "text-apex-black" : "text-apex-cream"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base md:text-lg leading-relaxed",
            light ? "text-gray-600" : "text-apex-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
