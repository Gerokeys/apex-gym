import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with APEX Performance Club. Book a free trial, enquire about membership, or ask us anything. Located in Westlands, Nairobi.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
