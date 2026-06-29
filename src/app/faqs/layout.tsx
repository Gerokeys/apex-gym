import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about APEX Performance Club — membership, training, facilities, and class bookings.",
};

export default function FAQsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
