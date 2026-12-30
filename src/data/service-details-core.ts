import type { ServiceDetail } from "@/data/service-detail-types";

export const CORE_SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "web-development",
    name: "Web Development",
    eyebrow: "Engineering Service",
    lead: "Modern, fast, SEO-ready web applications, e-commerce storefronts, and custom enterprise platforms engineered with Next.js and React.",
    heroImage: "/images/portfolio-ecommerce.jpg",
    caseImage: "/images/portfolio-dashboard.jpg",
    features: [
      {
        title: "Custom Web Apps",
        description:
          "Full-stack React & Next.js apps tailored to business workflows.",
        icon: "code",
      },
      {
        title: "Performance & SEO",
        description: "Core Web Vitals tuning, SSR/PPR & structured metadata.",
        icon: "zap",
      },
      {
        title: "E-Commerce Platforms",
        description:
          "Conversion-focused stores with secure payments & inventory.",
        icon: "layout",
      },
      {
        title: "API & Integrations",
        description: "REST/GraphQL APIs, CRMs, ERPs & third-party tools.",
        icon: "cloud",
      },
      {
        title: "QA & Security",
        description: "Automated testing, validation & security best practices.",
        icon: "check",
      },
      {
        title: "Ongoing Support",
        description: "Proactive updates, monitoring & SLA-backed care.",
        icon: "headphones",
      },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Redux Toolkit",
      "REST APIs",
    ],
    outcomeTitle: "Average Performance Score",
    outcomeValue: "98 / 100",
    outcomeSubtitle: "Measured across production Next.js deployments.",
  },
  {
    slug: "mobile-development",
    name: "Mobile App Development",
    eyebrow: "Android & iOS",
    lead: "Intuitive, high-performance mobile apps engineered for smooth animations, offline resilience, and strong daily retention.",
    heroImage: "/images/portfolio-fitness.jpg",
    caseImage: "/images/portfolio-fitness.jpg",
    features: [
      {
        title: "Cross-Platform Apps",
        description: "Single clean codebase with Flutter & React Native.",
        icon: "smartphone",
      },
      {
        title: "Native Performance",
        description: "Fast 60fps UI, push notifications & biometrics.",
        icon: "palette",
      },
      {
        title: "Backend & Sync",
        description: "Real-time APIs, cloud auth & secure data storage.",
        icon: "layout",
      },
      {
        title: "App Store Launch",
        description: "Store submission, compliance & release management.",
        icon: "check",
      },
      {
        title: "Analytics & Crash Ops",
        description: "Event tracking & performance monitoring.",
        icon: "zap",
      },
      {
        title: "App Maintenance",
        description: "OS updates, new features & 24/7 support.",
        icon: "headphones",
      },
    ],
    stack: [
      "React Native",
      "Flutter",
      "Swift",
      "Kotlin",
      "Firebase",
      "REST APIs",
      "TypeScript",
      "Push SDKs",
    ],
    outcomeTitle: "Avg. Store Rating",
    outcomeValue: "4.9 ★",
    outcomeSubtitle: "Across launched consumer & business apps.",
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    eyebrow: "Product Design",
    lead: "Research-backed user journeys, wireframes, interactive Figma prototypes, and scalable design systems users genuinely enjoy.",
    heroImage: "/images/blog-workspace.jpg",
    caseImage: "/images/portfolio-dashboard.jpg",
    features: [
      {
        title: "UX Research",
        description: "User interviews, audits & journey mapping.",
        icon: "target",
      },
      {
        title: "Wireframing",
        description: "Clear information architecture & rapid flows.",
        icon: "layout",
      },
      {
        title: "Visual UI Design",
        description: "Crisp, accessible, brand-aligned interfaces.",
        icon: "palette",
      },
      {
        title: "Design Systems",
        description: "Reusable tokens & documented Figma libraries.",
        icon: "code",
      },
      {
        title: "Interactive Prototypes",
        description: "Clickable flows for testing before development.",
        icon: "play",
      },
      {
        title: "Usability Testing",
        description: "Real feedback loops that lift conversions.",
        icon: "check",
      },
    ],
    stack: [
      "Figma",
      "Design Tokens",
      "Prototyping",
      "Wireframing",
      "WCAG A11y",
      "Component Kits",
      "UX Audits",
      "Micro-UI",
    ],
    outcomeTitle: "Avg. Conversion Lift",
    outcomeValue: "+38%",
    outcomeSubtitle: "After redesigning core onboarding & checkout flows.",
  },
];
