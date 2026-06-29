import { MembershipPlan } from "@/types";

export const membershipPlans: MembershipPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 4500,
    period: "month",
    tagline: "The perfect entry point",
    features: [
      "Full gym floor access",
      "Unlimited cardio equipment",
      "2 group classes per week",
      "Locker room & towel service",
      "Fitness assessment (on joining)",
      "APEX mobile app access",
    ],
    cta: "Start Today",
  },
  {
    id: "performance",
    name: "Performance",
    price: 8500,
    period: "month",
    tagline: "For those who are serious",
    features: [
      "Everything in Starter",
      "Unlimited group classes",
      "2 personal training sessions/month",
      "Monthly nutrition check-in",
      "Body composition scans",
      "Recovery suite access",
      "Guest pass (2/month)",
      "Priority class booking",
    ],
    featured: true,
    cta: "Join Performance",
  },
  {
    id: "elite",
    name: "Elite",
    price: 14000,
    period: "month",
    tagline: "No limits",
    features: [
      "Everything in Performance",
      "8 personal training sessions/month",
      "Full nutrition programme",
      "Dedicated coach assignment",
      "Recovery suite (unlimited)",
      "Quarterly transformation review",
      "Guest passes (unlimited)",
      "24/7 access",
      "Priority support line",
    ],
    cta: "Go Elite",
  },
];

export const membershipPerks = [
  {
    title: "State-of-the-Art Equipment",
    description:
      "Over 150 pieces of commercial-grade equipment from Technogym, Life Fitness, and Hammer Strength.",
  },
  {
    title: "Expert Coaching Team",
    description:
      "Every coach holds internationally recognised qualifications and a minimum 5 years of professional experience.",
  },
  {
    title: "Premium Facilities",
    description:
      "Olympic lifting platforms, functional training rig, group studio, recovery suite, and luxury changing rooms.",
  },
  {
    title: "Results Guarantee",
    description:
      "Follow our programme for 90 days and see measurable results — or we'll extend your membership free of charge.",
  },
];
