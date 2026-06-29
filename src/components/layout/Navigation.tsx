"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/trainers", label: "Trainers" },
  { href: "/membership", label: "Membership" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled || !isHome
            ? "bg-apex-black/95 backdrop-blur-sm border-b border-apex-border"
            : "bg-transparent"
        )}
      >
        <nav className="container-apex flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="text-display text-2xl md:text-3xl text-apex-cream group-hover:text-apex-gold transition-colors duration-300">
              APEX
            </span>
            <span className="label-text text-[8px] text-apex-muted tracking-[0.2em]">
              PERFORMANCE CLUB
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "label-text text-[10px] transition-colors duration-200",
                  pathname === link.href
                    ? "text-apex-gold"
                    : "text-apex-cream/70 hover:text-apex-cream"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/timetable"
              className="label-text text-[10px] text-apex-muted hover:text-apex-cream transition-colors duration-200"
            >
              Class Timetable
            </Link>
            <Link
              href="/contact#trial"
              className="label-text text-[10px] bg-apex-gold text-apex-black px-5 py-2.5 hover:bg-apex-gold-light transition-colors duration-300"
            >
              Free Trial →
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 group"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={cn(
                "block w-6 h-px bg-apex-cream transition-all duration-300",
                menuOpen && "rotate-45 translate-y-[5px]"
              )}
            />
            <span
              className={cn(
                "block w-6 h-px bg-apex-cream transition-all duration-300",
                menuOpen && "-rotate-45 -translate-y-[3px]"
              )}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-apex-black flex flex-col"
          >
            <div className="container-apex pt-24 pb-12 flex flex-col h-full">
              <nav className="flex flex-col gap-2 flex-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "text-display text-5xl text-apex-cream hover:text-apex-gold transition-colors duration-200 block py-2",
                        pathname === link.href && "text-apex-gold"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.46, duration: 0.4 }}
                >
                  <Link
                    href="/timetable"
                    className="text-display text-5xl text-apex-cream hover:text-apex-gold transition-colors duration-200 block py-2"
                  >
                    Timetable
                  </Link>
                </motion.div>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="flex flex-col gap-4 pt-8 border-t border-apex-border"
              >
                <Link
                  href="/contact#trial"
                  className="label-text text-[11px] bg-apex-gold text-apex-black px-8 py-4 text-center hover:bg-apex-gold-light transition-colors duration-300"
                >
                  Book Free Trial →
                </Link>
                <div className="flex gap-6">
                  <a
                    href="tel:+254700000000"
                    className="label-text text-[10px] text-apex-muted hover:text-apex-cream"
                  >
                    +254 700 000 000
                  </a>
                  <a
                    href="mailto:hello@apexperformanceclub.co.ke"
                    className="label-text text-[10px] text-apex-muted hover:text-apex-cream"
                  >
                    Email Us
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
