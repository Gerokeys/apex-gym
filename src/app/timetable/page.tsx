"use client";

import { useState } from "react";
import { classes, days, categories } from "@/lib/data/timetable";
import { cn } from "@/lib/utils";

const levelColors: Record<string, string> = {
  Beginner: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  Intermediate: "text-amber-400 border-amber-400/30 bg-amber-400/10",
  Advanced: "text-red-400 border-red-400/30 bg-red-400/10",
  "All Levels": "text-apex-muted border-apex-border bg-apex-surface",
};

export default function TimetablePage() {
  const [activeDay, setActiveDay] = useState("Monday");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = classes.filter(
    (c) =>
      c.day === activeDay &&
      (activeCategory === "All" || c.category === activeCategory)
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-apex-black pt-32 pb-20 border-b border-apex-border">
        <div className="container-apex">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-apex-gold" />
            <span className="label-text text-[10px] text-apex-gold">
              Schedule
            </span>
          </div>
          <h1 className="text-display text-7xl md:text-9xl text-apex-cream leading-[0.88] mb-6">
            CLASS
            <br />
            <span className="text-apex-gold">TIMETABLE</span>
          </h1>
          <p className="text-apex-muted text-lg max-w-xl">
            20+ coached classes per week across all fitness categories. Book
            through our app or call reception.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-apex-dark border-b border-apex-border sticky top-16 md:top-20 z-30">
        <div className="container-apex">
          {/* Day selector */}
          <div className="flex gap-0 overflow-x-auto scrollbar-none border-b border-apex-border">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={cn(
                  "label-text text-[9px] px-4 md:px-6 py-4 border-r border-apex-border flex-shrink-0 transition-colors duration-200 whitespace-nowrap",
                  activeDay === day
                    ? "bg-apex-gold text-apex-black"
                    : "text-apex-muted hover:text-apex-cream"
                )}
              >
                {day.slice(0, 3).toUpperCase()}
                <span className="hidden md:inline">
                  {day.slice(3)}
                </span>
              </button>
            ))}
          </div>

          {/* Category filter */}
          <div className="flex gap-2 py-3 overflow-x-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "label-text text-[9px] px-3 py-1.5 border flex-shrink-0 transition-colors duration-200",
                  activeCategory === cat
                    ? "border-apex-gold text-apex-gold"
                    : "border-apex-border text-apex-muted hover:text-apex-cream hover:border-apex-border"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Classes */}
      <section className="bg-apex-black min-h-screen py-8">
        <div className="container-apex">
          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-apex-muted text-base">
                No classes match this filter on {activeDay}.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filtered
                .sort((a, b) => a.time.localeCompare(b.time))
                .map((cls) => (
                  <div
                    key={cls.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-apex-dark border border-apex-border hover:border-apex-gold/40 transition-colors duration-200 gap-4"
                  >
                    {/* Time */}
                    <div className="flex-shrink-0 w-16">
                      <span className="text-display text-xl text-apex-gold">
                        {cls.time}
                      </span>
                    </div>

                    {/* Class Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-apex-cream font-semibold text-sm mb-1">
                        {cls.name}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="text-apex-muted text-xs">
                          {cls.trainer}
                        </span>
                        <span className="text-apex-border">·</span>
                        <span className="text-apex-muted text-xs">
                          {cls.duration}
                        </span>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span
                        className={cn(
                          "label-text text-[8px] border px-2 py-1",
                          levelColors[cls.level]
                        )}
                      >
                        {cls.level}
                      </span>
                      <div className="text-right">
                        <div className="text-apex-muted text-xs">
                          {cls.spotsLeft}/{cls.spots} spots
                        </div>
                        <div
                          className={cn(
                            "text-[10px] font-semibold",
                            cls.spotsLeft <= 3
                              ? "text-red-400"
                              : cls.spotsLeft <= 8
                              ? "text-amber-400"
                              : "text-emerald-400"
                          )}
                        >
                          {cls.spotsLeft <= 3
                            ? "Almost Full"
                            : cls.spotsLeft <= 8
                            ? "Filling Up"
                            : "Available"}
                        </div>
                      </div>
                      <a
                        href="/contact#booking"
                        className="label-text text-[9px] bg-apex-gold text-apex-black px-4 py-2 hover:bg-apex-gold-light transition-colors duration-200 flex-shrink-0"
                      >
                        Book
                      </a>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* Note */}
      <section className="bg-apex-dark py-12 border-t border-apex-border">
        <div className="container-apex">
          <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
            <p className="text-apex-muted text-sm max-w-xl">
              Class bookings open 7 days in advance. Download the APEX app or
              call{" "}
              <a
                href="tel:+254700000000"
                className="text-apex-gold hover:text-apex-gold-light"
              >
                +254 700 000 000
              </a>{" "}
              to reserve your spot. Walk-ins welcome on a space-available basis.
            </p>
            <a
              href="/contact"
              className="label-text text-[9px] border border-apex-border text-apex-muted hover:border-apex-gold hover:text-apex-gold px-5 py-2.5 transition-colors duration-200 flex-shrink-0"
            >
              Contact Reception →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
