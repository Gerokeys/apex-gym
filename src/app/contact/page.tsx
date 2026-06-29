"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const enquiryTypes = [
  "Membership Enquiry",
  "Free Trial Booking",
  "Personal Training",
  "Nutrition Coaching",
  "Corporate Membership",
  "General Question",
];

const hours = [
  { days: "Monday – Friday", time: "5:30am – 10:00pm" },
  { days: "Saturday", time: "7:00am – 8:00pm" },
  { days: "Sunday", time: "8:00am – 6:00pm" },
  { days: "Public Holidays", time: "8:00am – 5:00pm" },
];

export default function ContactPage() {
  const [type, setType] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-apex-black pt-32 pb-20 border-b border-apex-border">
        <div className="container-apex">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-apex-gold" />
            <span className="label-text text-[10px] text-apex-gold">
              Get In Touch
            </span>
          </div>
          <h1 className="text-display text-7xl md:text-9xl text-apex-cream leading-[0.88]">
            LET&apos;S
            <br />
            <span className="text-apex-gold">TALK</span>
          </h1>
        </div>
      </section>

      {/* Main content */}
      <section className="bg-apex-black py-24">
        <div className="container-apex">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Contact info — left */}
            <div className="lg:col-span-2 space-y-12">
              {/* Direct contacts */}
              <div>
                <h3 className="label-text text-[10px] text-apex-gold mb-6">
                  Direct Contact
                </h3>
                <div className="space-y-5">
                  <a
                    href="https://wa.me/254700000000"
                    className="flex items-start gap-4 group"
                  >
                    <MessageCircle
                      size={16}
                      className="text-apex-gold flex-shrink-0 mt-0.5"
                    />
                    <div>
                      <div className="text-apex-cream text-sm font-semibold group-hover:text-apex-gold transition-colors">
                        WhatsApp
                      </div>
                      <div className="text-apex-muted text-sm">
                        +254 700 000 000
                      </div>
                      <div className="label-text text-[8px] text-apex-muted mt-0.5">
                        Fastest response — typically under 1 hour
                      </div>
                    </div>
                  </a>
                  <a
                    href="tel:+254700000000"
                    className="flex items-start gap-4 group"
                  >
                    <Phone
                      size={16}
                      className="text-apex-muted flex-shrink-0 mt-0.5"
                    />
                    <div>
                      <div className="text-apex-cream text-sm font-semibold group-hover:text-apex-gold transition-colors">
                        Phone
                      </div>
                      <div className="text-apex-muted text-sm">
                        +254 700 000 000
                      </div>
                    </div>
                  </a>
                  <a
                    href="mailto:hello@apexperformanceclub.co.ke"
                    className="flex items-start gap-4 group"
                  >
                    <Mail
                      size={16}
                      className="text-apex-muted flex-shrink-0 mt-0.5"
                    />
                    <div>
                      <div className="text-apex-cream text-sm font-semibold group-hover:text-apex-gold transition-colors">
                        Email
                      </div>
                      <div className="text-apex-muted text-sm">
                        hello@apexperformanceclub.co.ke
                      </div>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <MapPin
                      size={16}
                      className="text-apex-muted flex-shrink-0 mt-0.5"
                    />
                    <div>
                      <div className="text-apex-cream text-sm font-semibold">
                        Location
                      </div>
                      <div className="text-apex-muted text-sm">
                        Apex House, Waiyaki Way
                        <br />
                        Westlands, Nairobi 00100
                      </div>
                      <a
                        href="https://maps.google.com"
                        className="label-text text-[9px] text-apex-gold hover:text-apex-gold-light mt-1 block"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Directions →
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Clock size={14} className="text-apex-gold" />
                  <h3 className="label-text text-[10px] text-apex-gold">
                    Opening Hours
                  </h3>
                </div>
                <div className="space-y-3">
                  {hours.map((h, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center text-sm"
                    >
                      <span className="text-apex-muted">{h.days}</span>
                      <span className="text-apex-cream font-medium">
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-apex-muted text-xs mt-4">
                  Elite members have 24/7 access.
                </p>
              </div>

              {/* Map embed placeholder */}
              <div id="trial" className="scroll-mt-24">
                <div className="relative aspect-[4/3] bg-apex-surface border border-apex-border overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.063!2d36.7998!3d-1.2635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f173f!2sWestlands%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1234567890"
                    className="w-full h-full grayscale"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.8)" }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="APEX Performance Club Location"
                  />
                </div>
              </div>
            </div>

            {/* Form — right */}
            <div id="membership" className="lg:col-span-3 scroll-mt-24">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-16 h-16 bg-apex-gold flex items-center justify-center mb-6">
                    <span className="text-display text-3xl text-apex-black">✓</span>
                  </div>
                  <h3 className="text-display text-4xl text-apex-cream mb-4">
                    MESSAGE SENT
                  </h3>
                  <p className="text-apex-muted text-base max-w-sm">
                    Thank you, {form.name}. We&apos;ll be in touch within 1
                    working hour. Or WhatsApp us for an even faster response.
                  </p>
                  <a
                    href="https://wa.me/254700000000"
                    className="mt-8 label-text text-[10px] bg-apex-gold text-apex-black px-8 py-4 hover:bg-apex-gold-light transition-colors"
                  >
                    WhatsApp Us Now →
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="label-text text-[10px] text-apex-gold mb-8">
                      Send Us a Message
                    </h3>
                  </div>

                  {/* Enquiry type */}
                  <div>
                    <label className="label-text text-[9px] text-apex-muted block mb-3">
                      Enquiry Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {enquiryTypes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setType(t)}
                          className={cn(
                            "label-text text-[9px] px-3 py-2 border transition-colors duration-200",
                            type === t
                              ? "border-apex-gold text-apex-gold bg-apex-gold/10"
                              : "border-apex-border text-apex-muted hover:border-apex-gold/50 hover:text-apex-cream"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="label-text text-[9px] text-apex-muted block mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full bg-apex-surface border border-apex-border text-apex-cream text-sm px-4 py-3 focus:outline-none focus:border-apex-gold transition-colors duration-200 placeholder:text-apex-muted/50"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="label-text text-[9px] text-apex-muted block mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full bg-apex-surface border border-apex-border text-apex-cream text-sm px-4 py-3 focus:outline-none focus:border-apex-gold transition-colors duration-200 placeholder:text-apex-muted/50"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="label-text text-[9px] text-apex-muted block mb-2"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full bg-apex-surface border border-apex-border text-apex-cream text-sm px-4 py-3 focus:outline-none focus:border-apex-gold transition-colors duration-200 placeholder:text-apex-muted/50"
                      placeholder="+254 7XX XXX XXX"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="label-text text-[9px] text-apex-muted block mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full bg-apex-surface border border-apex-border text-apex-cream text-sm px-4 py-3 focus:outline-none focus:border-apex-gold transition-colors duration-200 placeholder:text-apex-muted/50 resize-none"
                      placeholder="Tell us about your goals, questions, or what you'd like to book..."
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <Button type="submit" variant="primary" size="lg">
                      Send Message →
                    </Button>
                    <p className="text-apex-muted text-xs self-center">
                      We typically respond within 1 working hour.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
