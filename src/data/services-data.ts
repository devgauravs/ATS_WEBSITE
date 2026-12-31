export type ServiceIconKey =
  "code" | "smartphone" | "palette" | "megaphone" | "cloud" | "layers";

export interface ServiceOverviewItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export interface ServiceCatalogItem {
  id: string;
  number: string;
  title: string;
  description: string;
  bullets: readonly string[];
  href: string;
  ctaLabel: string;
  icon: ServiceIconKey | "server" | "shield";
}

export interface EngagementStep {
  number: string;
  title: string;
  description: string;
}

export const ALL_SERVICES: ServiceOverviewItem[] = [
  {
    id: "mobile-development",
    slug: "mobile-development",
    title: "Mobile App Development",
    description:
      "We build fast, reliable Android and iOS apps that are easy to use and ready to scale as your user base grows.",
    icon: "smartphone",
  },
  {
    id: "web-development",
    slug: "web-development",
    title: "Web Development",
    description:
      "Your website is often the first thing customers see. We make sites and web apps that look current, work on every screen and can expand with your business.",
    icon: "code",
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "We design screens that look good and feel natural to use, keeping your users' needs at the centre of every decision.",
    icon: "palette",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing & SEO",
    description:
      "We help the right people find you online and turn that attention into business enquiries, using data to guide each campaign.",
    icon: "megaphone",
  },
  {
    id: "cloud-solutions",
    slug: "cloud-solutions",
    title: "Cloud Solutions & DevOps",
    description:
      "We set up cloud hosting and automated release pipelines so your application stays fast, secure and available.",
    icon: "cloud",
  },
  {
    id: "it-consulting",
    slug: "it-consulting",
    title: "IT Consulting",
    description:
      "Technical audits, modernization plans & engineering advisory.",
    icon: "layers",
  },
];

export const SERVICE_CATALOG: ServiceCatalogItem[] = [
  {
    id: "mobile-development",
    number: "01",
    title: "Mobile App Development",
    description:
      "We build fast, reliable Android and iOS apps that are easy to use and ready to scale as your user base grows.",
    bullets: [
      "Custom Android & iOS Application Development",
      "Cross-Platform App Development",
      "React Native & Flutter Development",
      "Expo-Based Application Development",
      "Enterprise & Business Applications",
      "FinTech, Healthcare, E-commerce & On-Demand Applications",
      "API & Third-Party SDK Integration",
      "App Maintenance, Testing & Deployment",
    ],
    href: "/services/mobile-development",
    ctaLabel: "Learn More",
    icon: "smartphone",
  },
  {
    id: "web-development",
    number: "02",
    title: "Web Development",
    description:
      "Your website is often the first thing customers see. We make sites and web apps that look current, work on every screen and can expand with your business.",
    bullets: [
      "Custom Website Design & Development",
      "Business & Corporate Websites",
      "Custom Web Application Development",
      "E-commerce Website Development",
      "CMS Development & Integration",
      "Frontend & Backend Development",
      "REST API Development & Integration",
      "Website Optimization, Security & Maintenance",
    ],
    href: "/services/web-development",
    ctaLabel: "Learn More",
    icon: "code",
  },
  {
    id: "backend-api-development",
    number: "03",
    title: "Backend & API Development",
    description:
      "Behind every good app is a dependable server side. We build backends that keep your data safe, respond quickly and handle growing traffic.",
    bullets: [
      "Node.js & Express.js Development",
      "Python & Flask Development",
      "RESTful API Architecture & Development",
      "Third-Party API Integration",
      "Authentication & Authorization (JWT, OAuth)",
      "Database Architecture & Optimization",
      "Real-Time Applications & Socket Integration",
      "Microservices & Scalable Backend Solutions",
    ],
    href: "/contact",
    ctaLabel: "Discuss Backend",
    icon: "server",
  },
  {
    id: "ui-ux-design",
    number: "04",
    title: "UI/UX Design",
    description:
      "We design screens that look good and feel natural to use, keeping your users' needs at the centre of every decision.",
    bullets: [
      "User Interface (UI) Design",
      "User Experience (UX) Design",
      "Website & Mobile App Design",
      "Wireframing & Interactive Prototyping",
      "Design Systems & Component Libraries",
      "Responsive Web & Mobile Interfaces",
      "Figma-Based Design & Prototyping",
    ],
    href: "/services/ui-ux-design",
    ctaLabel: "Learn More",
    icon: "palette",
  },
];

export const ENGAGEMENT_STEPS: EngagementStep[] = [
  { number: "01", title: "Discover", description: "Goals, users & scope" },
  { number: "02", title: "Design", description: "UX flows & UI system" },
  { number: "03", title: "Develop", description: "Agile sprints & QA" },
  { number: "04", title: "Deliver", description: "Launch & 24/7 care" },
];
