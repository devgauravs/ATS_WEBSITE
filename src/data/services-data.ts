export type ServiceIconKey =
  "code" | "smartphone" | "palette" | "megaphone" | "cloud" | "layers";

export interface ServiceOverviewItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export interface EngagementStep {
  number: string;
  title: string;
  description: string;
}

export const ALL_SERVICES: ServiceOverviewItem[] = [
  {
    id: "web-development",
    slug: "web-development",
    title: "Web Development",
    description:
      "Scalable Next.js websites, SaaS dashboards, portals, and APIs.",
    icon: "code",
  },
  {
    id: "mobile-development",
    slug: "mobile-development",
    title: "Mobile App Development",
    description: "High-performance Android & iOS apps built for retention.",
    icon: "smartphone",
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "User research, wireframes, prototypes & Figma design systems.",
    icon: "palette",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing",
    description: "SEO, paid ads, content & conversion optimization strategies.",
    icon: "megaphone",
  },
  {
    id: "cloud-solutions",
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    description: "Cloud architecture, CI/CD, migrations & 99.9% uptime SLAs.",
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

export const ENGAGEMENT_STEPS: EngagementStep[] = [
  { number: "01", title: "Discover", description: "Goals, users & scope" },
  { number: "02", title: "Design", description: "UX flows & UI system" },
  { number: "03", title: "Develop", description: "Agile sprints & QA" },
  { number: "04", title: "Deliver", description: "Launch & 24/7 care" },
];
