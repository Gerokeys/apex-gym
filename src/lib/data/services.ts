import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "personal-training",
    number: "01",
    name: "Personal Training",
    tagline: "Precision coaching built around you",
    description:
      "One-on-one training sessions designed specifically around your body, goals, and schedule. Your coach designs, adjusts, and evolves your programme in real time — no guessing, no plateaus.",
    benefits: [
      "Fully personalised programming",
      "Real-time technique correction",
      "Accountability and consistency",
      "Faster, measurable results",
      "Injury prevention built in",
    ],
    whoItIsFor:
      "Anyone serious about results — whether you're starting from zero or breaking through a plateau. Ideal for those who want expert guidance and a clear path forward.",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&q=85&fit=crop",
    icon: "dumbbell",
  },
  {
    id: "strength-training",
    number: "02",
    name: "Strength Training",
    tagline: "Build the foundation that changes everything",
    description:
      "Progressive resistance training programs that develop raw strength, muscle mass, and structural resilience. We use free weights, barbells, and machines with scientific periodisation to drive consistent gains.",
    benefits: [
      "Increased lean muscle mass",
      "Improved bone density",
      "Boosted resting metabolism",
      "Enhanced athletic performance",
      "Long-term joint and structural health",
    ],
    whoItIsFor:
      "From complete beginners to experienced lifters looking to break records. We coach the fundamentals while progressively overloading for continued adaptation.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=85&fit=crop",
    icon: "barbell",
  },
  {
    id: "weight-loss",
    number: "03",
    name: "Weight Loss Programme",
    tagline: "Sustainable transformation, not quick fixes",
    description:
      "A comprehensive 12-week programme combining targeted training, nutrition coaching, and behaviour change. We address the whole picture — not just the scale — to create changes that last a lifetime.",
    benefits: [
      "Structured 12-week roadmap",
      "Weekly check-ins and adjustments",
      "Nutrition guidance included",
      "Mindset and habit coaching",
      "Measurable body composition tracking",
    ],
    whoItIsFor:
      "Those who have tried diets and short-term fixes without lasting success. This programme builds the lifestyle foundations that make results permanent.",
    image:
      "https://images.unsplash.com/photo-1549476464-37392f717541?w=1200&q=85&fit=crop",
    icon: "activity",
  },
  {
    id: "group-classes",
    number: "04",
    name: "Group Classes",
    tagline: "Energy is contagious — come catch it",
    description:
      "From HIIT and boxing to yoga and cycling, our group classes deliver coached, high-energy workouts in a community format. Every session is programmed by our coaches for maximum effectiveness.",
    benefits: [
      "20+ weekly class options",
      "All fitness levels welcome",
      "Coach-led with personal attention",
      "Community and accountability",
      "Variety that keeps you engaged",
    ],
    whoItIsFor:
      "People who thrive in a group environment, enjoy variety, and want expert coaching without the one-on-one price tag. Great for building consistency.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=85&fit=crop",
    icon: "users",
  },
  {
    id: "nutrition-coaching",
    number: "05",
    name: "Nutrition Coaching",
    tagline: "Food is your most powerful training tool",
    description:
      "Personalised nutrition plans developed by our registered dietitian and nutrition specialists. We work with your culture, preferences, and lifestyle — not against them — to optimise performance and body composition.",
    benefits: [
      "Custom meal planning",
      "Macro and micronutrient guidance",
      "Supplement recommendations",
      "Kenyan food database included",
      "Monthly plan reviews and adjustments",
    ],
    whoItIsFor:
      "Anyone whose training results have plateaued despite consistent effort — often a sign that nutrition is the missing variable. Also excellent for those with specific health goals.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=85&fit=crop",
    icon: "apple",
  },
  {
    id: "functional-training",
    number: "06",
    name: "Functional Training",
    tagline: "Move better. Perform better. Live better",
    description:
      "Training that enhances how your body moves in real life. We focus on mobility, stability, coordination, and strength through movement patterns — building bodies that are capable, resilient, and pain-free.",
    benefits: [
      "Improved daily movement quality",
      "Chronic pain reduction",
      "Enhanced athletic capability",
      "Core and postural strength",
      "Reduced injury risk",
    ],
    whoItIsFor:
      "Office workers with postural issues, active individuals wanting to move better, and athletes seeking a competitive edge through superior movement mechanics.",
    image:
      "https://images.unsplash.com/photo-1599058917765-a780efa2d421?w=1200&q=85&fit=crop",
    icon: "zap",
  },
  {
    id: "recovery",
    number: "07",
    name: "Recovery & Regeneration",
    tagline: "Where real progress is made",
    description:
      "Elite performance demands elite recovery. Our recovery services include sports massage, contrast therapy, compression, and guided mobility — helping you train harder, more often, with less breakdown.",
    benefits: [
      "Reduced muscle soreness",
      "Faster recovery between sessions",
      "Improved sleep quality",
      "Injury prevention",
      "Enhanced performance output",
    ],
    whoItIsFor:
      "High-frequency trainers, athletes in competition phases, and anyone managing the physical demands of a busy Nairobi lifestyle. Recovery is not optional at the elite level.",
    image:
      "https://images.unsplash.com/photo-1573590330099-d6c7355ec595?w=1200&q=85&fit=crop",
    icon: "heart",
  },
];
