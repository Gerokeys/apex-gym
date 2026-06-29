import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Class Timetable",
  description:
    "Browse the APEX Performance Club weekly class schedule — HIIT, strength, yoga, group fitness, and more. 20+ classes per week in Westlands, Nairobi.",
};

export default function TimetableLayout({ children }: { children: React.ReactNode }) {
  return children;
}
