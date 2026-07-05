export interface ProcessStep {
  id: string;
  index: string;
  title: string;
  description: string;
  keyPoints: string[];
}

export const processSteps: ProcessStep[] = [
  {
    id: "discovery",
    index: "01",
    title: "Discovery Call",
    description:
      "Every project begins with a conversation, not a proposal. We take the time to understand your business, your audience, your competitors, and what success actually looks like for you — timeline and budget included.",
    keyPoints: ["Business Goals", "Target Audience", "Competitors", "Timeline & Budget"],
  },
  {
    id: "strategy",
    index: "02",
    title: "Strategy & Planning",
    description:
      "Before anything is designed, we define scope, sitemap, user flow, and the technology stack — a roadmap that ties every technical decision back to a business goal.",
    keyPoints: ["Project Scope", "Sitemap & Flow", "Tech Stack", "Roadmap"],
  },
  {
    id: "design",
    index: "03",
    title: "Design & Prototype",
    description:
      "We build real, interactive prototypes — not static mockups. You review it, we refine it, and nothing moves into development until the direction is one you're confident in.",
    keyPoints: ["Wireframes", "UI Design", "Interactive Prototype", "Feedback Rounds"],
  },
  {
    id: "development",
    index: "04",
    title: "Development",
    description:
      "Once approved, we build on modern foundations — Next.js, TypeScript, Tailwind — with performance, accessibility, and clean architecture treated as requirements, not nice-to-haves.",
    keyPoints: ["Next.js & TypeScript", "Performance", "Accessibility", "Clean Architecture"],
  },
  {
    id: "testing",
    index: "05",
    title: "Testing & Quality Assurance",
    description:
      "Before launch, every feature is tested across real devices and browsers — responsiveness, forms, animations, and performance all get a final pass so nothing surprises you post-launch.",
    keyPoints: ["Cross-Browser Testing", "Responsiveness", "Forms & Animations", "Performance Audit"],
  },
  {
    id: "launch",
    index: "06",
    title: "Launch & Ongoing Support",
    description:
      "We deploy once everything is approved — and stay involved afterward with maintenance, monitoring, updates, and support whenever you need it.",
    keyPoints: ["Deployment", "Monitoring", "Maintenance", "Long-term Support"],
  },
];