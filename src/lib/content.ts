import type { LucideIcon } from "lucide-react";
import {
  Activity,
  CheckCircle2,
  Compass,
  Fingerprint,
  PenLine,
  Sparkles,
  Timer,
  TreePine,
  Sprout,
} from "lucide-react";

/** A product capability highlighted in the Features section. */
export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: "leaf" | "focus" | "health" | "streak" | "gold";
}

export const FEATURES: Feature[] = [
  {
    icon: Sprout,
    title: "Keep Promises",
    description:
      "Not another checklist. Each promise you keep is a vote for the person you're deciding to become — small, daily, and quietly powerful.",
    accent: "leaf",
  },
  {
    icon: Timer,
    title: "Focus Sessions",
    description:
      "Do the deep work. Run project-based focus sessions for what matters — Algorithms, Spanish, a morning routine — and make every minute count.",
    accent: "focus",
  },
  {
    icon: Activity,
    title: "Momentum",
    description:
      "A living 0–100 signal, not a fragile streak. Momentum builds as you show up and gently absorbs an off day instead of erasing your progress.",
    accent: "health",
  },
  {
    icon: Fingerprint,
    title: "Identity Growth",
    description:
      "Your kept promises accumulate into a maturing identity — Athlete, Mindful, Learner, Builder — backed by real evidence you can actually see.",
    accent: "gold",
  },
  {
    icon: TreePine,
    title: "Growth Stages",
    description:
      "Tracky evolves through six living stages, from Seed to Grove — earned from the commitments you keep, never from raw metrics.",
    accent: "streak",
  },
];

/** A step in the core loop, shown in the How It Works section. */
export interface Step {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
}

export const STEPS: Step[] = [
  {
    icon: Compass,
    step: "01",
    title: "Choose your Journey",
    description:
      "Decide who you want to become — Athlete, Mindful, Learner, Builder, or name your own. Your journey is the identity you're growing into.",
  },
  {
    icon: PenLine,
    step: "02",
    title: "Make a few Promises",
    description:
      "Small daily commitments under your journey. Start tiny — tiny is how it lasts. A promise is a decision about the kind of person you are.",
  },
  {
    icon: CheckCircle2,
    step: "03",
    title: "Keep them — cast your vote",
    description:
      "Every kept promise is a vote. Votes build momentum, deepen your identity, and grow Tracky alongside you. Miss a day? Take a Second Chance.",
  },
  {
    icon: Sparkles,
    step: "04",
    title: "Meet your Future You",
    description:
      "See where today's promises lead. Tracky shows the person taking shape — and grows right beside you, from a single seed to a flourishing grove.",
  },
];

/** A stage in Tracky's growth arc (Seed → Grove). */
export interface Stage {
  name: string;
  caption: string;
  description: string;
}

export const STAGES: Stage[] = [
  {
    name: "Seed",
    caption: "Planted",
    description: "Where every journey begins. A first promise, set into the soil.",
  },
  {
    name: "Sprout",
    caption: "Breaking through",
    description: "Early momentum reaches the surface. The habit is finding light.",
  },
  {
    name: "Bud",
    caption: "Taking shape",
    description: "Consistency forms. Your new identity starts to show itself.",
  },
  {
    name: "Bloom",
    caption: "Visibly growing",
    description: "Promises kept become who you are. The growth is unmistakable.",
  },
  {
    name: "Flourish",
    caption: "Deeply rooted",
    description: "Steady momentum, deep roots. A setback no longer sets you back.",
  },
  {
    name: "Grove",
    caption: "Self-sustaining",
    description: "A flourishing, established you — living evidence of who you've become.",
  },
];

/** A single row in the momentum-vs-streaks comparison. */
export interface Comparison {
  aspect: string;
  streak: string;
  tracky: string;
}

export const COMPARISONS: Comparison[] = [
  {
    aspect: "A missed day",
    streak: "Your streak snaps back to zero. Weeks of progress, erased.",
    tracky: "Momentum dips slightly, then recovers. Nothing is ever erased.",
  },
  {
    aspect: "How it feels",
    streak: "Guilt and pressure. One slip and you've failed.",
    tracky: "Calm. A missed promise becomes a Second Chance, not a punishment.",
  },
  {
    aspect: "What it measures",
    streak: "Raw counts and unbroken chains.",
    tracky: "Kept commitments that build a real, durable identity.",
  },
  {
    aspect: "A hard week",
    streak: "The chain breaks — and motivation breaks with it.",
    tracky: "Winter is rest, not failure. Your depth never regresses.",
  },
  {
    aspect: "What actually grows",
    streak: "A number that can vanish overnight.",
    tracky: "A living companion, Seed to Grove — and the person you're becoming.",
  },
];

/** A frequently asked question. */
export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "What is Tracky?",
    answer:
      "Tracky is a calm habit-building companion for iPhone. Instead of chasing streaks, it turns the small promises you keep into momentum, identity, and the growth of a living companion — from a single seed to a flourishing grove.",
  },
  {
    question: "How is momentum different from a streak?",
    answer:
      "A streak is fragile: miss one day and it resets to zero. Momentum is a living 0–100 signal that builds as you show up and gently absorbs an off day. A missed promise becomes a Second Chance, not a punishment — so your progress is never erased.",
  },
  {
    question: "Is my data private?",
    answer:
      "Yes. Your promises, focus sessions, and progress are stored on your device. Apple Health is entirely optional and only connected with your explicit permission. We don't sell your data. See our Privacy Policy for the full details.",
  },
  {
    question: "Does Tracky cost anything?",
    answer:
      "Tracky is free to start. Tracky Pro is an optional subscription that unlocks deeper analytics, Future You forecasting, and more. Pricing is shown honestly in the app — no countdowns, no pressure.",
  },
  {
    question: "What devices does Tracky support?",
    answer:
      "Tracky is built for iPhone on iOS 18 and later, with an optional Apple Health connection that you control.",
  },
  {
    question: "How does Tracky “grow”?",
    answer:
      "Tracky evolves through six living stages — Seed, Sprout, Bud, Bloom, Flourish, and Grove — earned from the commitments you keep. It grows from kept promises, never from raw metrics.",
  },
];

/** Support-page FAQ (operational questions). */
export const SUPPORT_FAQS: FAQItem[] = [
  {
    question: "How do I restore my subscription?",
    answer:
      "Open Tracky, go to Settings and tap Restore Purchases — or reinstall the app and tap Restore on the subscription screen. Subscriptions are tied to your Apple ID, so they follow you to any iPhone signed in with the same account.",
  },
  {
    question: "How do I cancel or manage my subscription?",
    answer:
      "Subscriptions are billed through Apple. Manage or cancel anytime in iOS Settings → tap your name → Subscriptions → Tracky. Your Pro access continues until the end of the current billing period.",
  },
  {
    question: "I got a new phone — is my progress safe?",
    answer:
      "Your Tracky data lives on your device. If you use iCloud device backup and Apple Health, your progress and weigh-ins restore with your phone. If anything looks off after a transfer, email us and we'll help you sort it out.",
  },
  {
    question: "How do I delete my data?",
    answer:
      "Because your data is stored on-device, deleting the app removes it from your iPhone. If you'd like help confirming everything is removed, reach out to trackysupport@gmail.com.",
  },
  {
    question: "I found a bug or have a feature request.",
    answer:
      "We'd genuinely love to hear it. Email trackysupport@gmail.com with as much detail as you can (and a screenshot if it helps). We read every message and reply within 48 hours.",
  },
];
