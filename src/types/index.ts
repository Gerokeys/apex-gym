export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  experience: string;
  qualifications: string[];
  specialties: string[];
  image: string;
  instagram?: string;
}

export interface Service {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  benefits: string[];
  whoItIsFor: string;
  image: string;
  icon: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  tagline: string;
  features: string[];
  featured?: boolean;
  cta: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  rating: number;
  transformation?: {
    before: string;
    after: string;
    duration: string;
  };
}

export interface ClassSchedule {
  id: string;
  name: string;
  trainer: string;
  day: string;
  time: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  category: string;
  spots: number;
  spotsLeft: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}
