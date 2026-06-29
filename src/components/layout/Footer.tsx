import Link from "next/link";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/trainers", label: "Trainers" },
  { href: "/membership", label: "Membership" },
  { href: "/timetable", label: "Class Timetable" },
  { href: "/gallery", label: "Gallery" },
];

const serviceLinks = [
  { href: "/services#personal-training", label: "Personal Training" },
  { href: "/services#strength-training", label: "Strength Training" },
  { href: "/services#weight-loss", label: "Weight Loss" },
  { href: "/services#group-classes", label: "Group Classes" },
  { href: "/services#nutrition-coaching", label: "Nutrition Coaching" },
  { href: "/services#recovery", label: "Recovery" },
];

export function Footer() {
  return (
    <footer className="bg-apex-dark border-t border-apex-border">
      <div className="container-apex py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-6 inline-block">
              <span className="text-display text-4xl text-apex-cream">APEX</span>
              <span className="label-text text-[8px] text-apex-muted tracking-[0.2em]">
                PERFORMANCE CLUB
              </span>
            </Link>
            <p className="text-apex-muted text-sm leading-relaxed mb-6 max-w-xs">
              Nairobi&apos;s premier performance gym. Built for those who demand more
              from themselves — and their training environment.
            </p>
            <div className="flex gap-4">
              {["IG", "FB", "TW", "YT"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="label-text text-[9px] text-apex-muted hover:text-apex-gold transition-colors duration-200 border border-apex-border hover:border-apex-gold px-2.5 py-1.5"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="label-text text-[10px] text-apex-gold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-apex-muted text-sm hover:text-apex-cream transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="label-text text-[10px] text-apex-gold mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-apex-muted text-sm hover:text-apex-cream transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="label-text text-[10px] text-apex-gold mb-6">
              Contact & Hours
            </h4>
            <ul className="space-y-4">
              <li>
                <span className="label-text text-[9px] text-apex-muted block mb-1">
                  Address
                </span>
                <p className="text-apex-cream text-sm">
                  Apex House, Waiyaki Way
                  <br />
                  Westlands, Nairobi
                </p>
              </li>
              <li>
                <span className="label-text text-[9px] text-apex-muted block mb-1">
                  Phone & WhatsApp
                </span>
                <a
                  href="tel:+254700000000"
                  className="text-apex-cream text-sm hover:text-apex-gold transition-colors duration-200"
                >
                  +254 700 000 000
                </a>
              </li>
              <li>
                <span className="label-text text-[9px] text-apex-muted block mb-1">
                  Email
                </span>
                <a
                  href="mailto:hello@apexperformanceclub.co.ke"
                  className="text-apex-cream text-sm hover:text-apex-gold transition-colors duration-200"
                >
                  hello@apexperformanceclub.co.ke
                </a>
              </li>
              <li>
                <span className="label-text text-[9px] text-apex-muted block mb-1">
                  Hours
                </span>
                <p className="text-apex-cream text-sm leading-relaxed">
                  Mon–Fri: 5:30am – 10:00pm
                  <br />
                  Sat: 7:00am – 8:00pm
                  <br />
                  Sun: 8:00am – 6:00pm
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-apex-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="label-text text-[9px] text-apex-muted">
            © {new Date().getFullYear()} APEX Performance Club. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="label-text text-[9px] text-apex-muted hover:text-apex-cream transition-colors duration-200"
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
