import type { Metadata } from "next";
import { Inter, Bebas_Neue, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "APEX Performance Club — Nairobi's Premier Gym",
    template: "%s | APEX Performance Club",
  },
  description:
    "Nairobi's premier performance gym. Expert coaching, world-class facilities, and a community built for those who demand more. Located in Westlands.",
  keywords: [
    "gym Nairobi",
    "personal training Nairobi",
    "fitness club Westlands",
    "best gym Kenya",
    "APEX gym",
    "strength training Nairobi",
  ],
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://apexperformanceclub.co.ke",
    siteName: "APEX Performance Club",
    title: "APEX Performance Club — Nairobi's Premier Gym",
    description:
      "Nairobi's premier performance gym. Expert coaching, world-class facilities.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bebasNeue.variable} ${playfairDisplay.variable}`}
    >
      <body className="bg-apex-black text-apex-cream antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
