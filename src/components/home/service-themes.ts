import type { ServiceIconKey } from "@/data/services-data";

export interface ExplorerServiceItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  meta: string;
  image: string;
  icon: ServiceIconKey;
  accent: string;
  glowA: string;
  glowB: string;
}

export const CAROUSEL_SERVICES: ExplorerServiceItem[] = [
  {
    id: "web-dev",
    slug: "web-development",
    title: "Web Development",
    subtitle: "Websites & Web Apps",
    description:
      "We analyze your business ideas and craft website layouts and page designs according to the target audience.",
    meta: "Next.js · React · Scalable APIs",
    image: "/images/portfolio-ecommerce.jpg",
    icon: "code",
    accent: "#3F5EFF",
    glowA: "rgba(63, 94, 255, 0.34)",
    glowB: "rgba(143, 164, 255, 0.24)",
  },
  {
    id: "mobile-dev",
    slug: "mobile-development",
    title: "Mobile App Development",
    subtitle: "Android & iOS",
    description:
      "Our innovative experts provide 360-degree solutions for your Android and iOS app development.",
    meta: "Native & Cross-Platform Apps",
    image: "/images/portfolio-fitness.jpg",
    icon: "smartphone",
    accent: "#0D9488",
    glowA: "rgba(20, 184, 166, 0.32)",
    glowB: "rgba(94, 234, 212, 0.22)",
  },
  {
    id: "ui-ux",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    subtitle: "Prototypes & Systems",
    description:
      "Enhance your customers' experience with an interactive look and feel. Our team crafts prototypes and gets them approved.",
    meta: "Figma · Wireframes · Design QA",
    image: "/images/portfolio-dashboard.jpg",
    icon: "palette",
    accent: "#8D48EC",
    glowA: "rgba(141, 72, 236, 0.34)",
    glowB: "rgba(0, 194, 243, 0.22)",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing",
    subtitle: "SEO & Growth",
    description:
      "Leveraging the best technology, we provide proven marketing strategies to rank your business in top results.",
    meta: "SEO · Paid Ads · Funnels",
    image: "/images/blog-workspace.jpg",
    icon: "megaphone",
    accent: "#F04E45",
    glowA: "rgba(255, 94, 87, 0.32)",
    glowB: "rgba(245, 158, 11, 0.22)",
  },
  {
    id: "cloud-solutions",
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    subtitle: "DevOps & Scale",
    description:
      "Cloud architecture, CI/CD, migrations and resilient infrastructure engineered for 99.9% uptime.",
    meta: "AWS · CI/CD · Cloud Migration",
    image: "/images/hero-illustration.jpg",
    icon: "cloud",
    accent: "#0284C7",
    glowA: "rgba(2, 132, 199, 0.32)",
    glowB: "rgba(56, 189, 248, 0.22)",
  },
  {
    id: "it-consulting",
    slug: "it-consulting",
    title: "IT Consulting",
    subtitle: "Strategy & Audits",
    description:
      "Technical audits, modernization roadmaps and engineering advisory tailored to ambitious teams.",
    meta: "Architecture · Audits · Roadmap",
    image: "/images/team-collab.jpg",
    icon: "layers",
    accent: "#7C3AED",
    glowA: "rgba(124, 58, 237, 0.32)",
    glowB: "rgba(196, 181, 253, 0.24)",
  },
];

export function getExplorerCardMotion(offset: number, isDeckExpanded: boolean) {
  const isActive = offset === 0;
  const absOff = Math.abs(offset);
  const sign = offset < 0 ? -1 : 1;

  if (!isDeckExpanded) {
    return {
      transform: isActive
        ? "translate(-50%, -50%) scale(1)"
        : "translate(-50%, -50%) scale(0.86)",
      opacity: isActive ? 1 : 0,
      zIndex: isActive ? 50 : 10,
    };
  }

  return {
    transform: isActive
      ? "translate(-50%, -50%) scale(1)"
      : absOff === 1
        ? `translate3d(calc(-50% + var(--deck-step-1) * ${sign}), -50%, -40px) rotateY(${sign * -24}deg) scale(0.9)`
        : absOff === 2
          ? `translate3d(calc(-50% + var(--deck-step-2) * ${sign}), -50%, -120px) rotateY(${sign * -32}deg) scale(0.8)`
          : "translate3d(-50%, -50%, -220px) scale(0.7)",
    opacity: isActive ? 1 : absOff === 1 ? 0.96 : absOff === 2 ? 0.84 : 0,
    zIndex: isActive ? 50 : absOff === 1 ? 40 : absOff === 2 ? 30 : 10,
  };
}
