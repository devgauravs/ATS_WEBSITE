import type { BlogPostItem, ProjectItem, ServiceItem } from "@/types";

export interface TrustMetric {
  id: string;
  value: string;
  label?: string;
  icon: "users" | "rocket" | "globe" | "shield";
}

export interface WhyReason {
  id: string;
  titleLines: [string, string];
  icon: "rocket" | "users" | "zap" | "headphones";
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: "search" | "pen" | "code" | "check";
}

export const TRUST_METRICS: TrustMetric[] = [
  { id: "experience", value: "10+", label: "Years Experience", icon: "users" },
  {
    id: "projects",
    value: "120+",
    label: "Projects Delivered",
    icon: "rocket",
  },
  { id: "clients", value: "Global Clients", icon: "globe" },
  { id: "delivery", value: "End-to-End Delivery", icon: "shield" },
];

export const HOME_SERVICES: ServiceItem[] = [
  {
    id: "web-dev",
    slug: "web-development",
    title: "Web Development",
    description:
      "We analyze your business ideas and craft website layouts and page designs according to the target audience.",
    iconName: "code",
  },
  {
    id: "mobile-dev",
    slug: "mobile-development",
    title: "Mobile App Development",
    description:
      "Our innovative experts provide 360-degree solutions for your Android and iOS app development.",
    iconName: "smartphone",
  },
  {
    id: "ui-ux",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Enhance your customers' experience with an interactive look and feel. Our team crafts prototypes and gets them approved.",
    iconName: "palette",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Leveraging the best technology, we provide proven marketing strategies to rank your business in top results.",
    iconName: "megaphone",
  },
];

export const WHY_CHOOSE_ITEMS: WhyReason[] = [
  {
    id: "innovative",
    titleLines: ["Innovative", "Solutions"],
    icon: "rocket",
  },
  { id: "dedicated", titleLines: ["Dedicated", "Team"], icon: "users" },
  { id: "on-time", titleLines: ["On-Time", "Delivery"], icon: "zap" },
  { id: "support", titleLines: ["24/7", "Support"], icon: "headphones" },
];

export const SELECTED_WORK: ProjectItem[] = [
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    category: "Web Development",
    image: "/images/portfolio-ecommerce.jpg",
    href: "#portfolio",
  },
  {
    id: "fitness",
    title: "Fitness Mobile App",
    category: "Mobile App Development",
    image: "/images/portfolio-fitness.jpg",
    href: "#portfolio",
  },
  {
    id: "dashboard",
    title: "Analytics Dashboard",
    category: "UI/UX Design",
    image: "/images/portfolio-dashboard.jpg",
    href: "#portfolio",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discover",
    title: "Discover",
    description: "Understand your goals",
    icon: "search",
  },
  {
    id: "design",
    title: "Design",
    description: "Plan and create",
    icon: "pen",
  },
  {
    id: "develop",
    title: "Develop",
    description: "Build with excellence",
    icon: "code",
  },
  {
    id: "deliver",
    title: "Deliver",
    description: "Launch and support",
    icon: "check",
  },
];

export const LATEST_ARTICLES: BlogPostItem[] = [
  {
    id: "web-trends-2026",
    title: "Top 10 Web Development Trends in 2026",
    date: "Dec 20, 2026",
    image: "/images/portfolio-ecommerce.jpg",
    href: "#blog",
  },
  {
    id: "mobile-apps-growth",
    title: "Why Mobile Apps Are Essential for Businesses",
    date: "Dec 12, 2026",
    image: "/images/portfolio-fitness.jpg",
    href: "#blog",
  },
  {
    id: "ui-ux-engagement",
    title: "UI/UX Tips to Improve User Engagement",
    date: "Dec 05, 2026",
    image: "/images/blog-workspace.jpg",
    href: "#blog",
  },
];
