import type { ProjectItem } from "@/types";

export interface PortfolioFilter {
  id: string;
  label: string;
}

export interface PortfolioProject extends ProjectItem {
  filterId: string;
}

export const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  { id: "all", label: "All Projects" },
  { id: "web-development", label: "Web Development" },
  { id: "mobile-apps", label: "Mobile Apps" },
  { id: "ui-ux-design", label: "UI/UX Design" },
  { id: "cloud-solutions", label: "Cloud Solutions" },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "ecommerce-platform",
    filterId: "web-development",
    title: "E-Commerce Platform",
    category: "Web Development",
    image: "/images/portfolio-ecommerce.jpg",
    href: "/contact",
    metric: "+42% Revenue",
  },
  {
    id: "fitness-app",
    filterId: "mobile-apps",
    title: "Fitness Mobile App",
    category: "Mobile Apps",
    image: "/images/portfolio-fitness.jpg",
    href: "/contact",
    metric: "4.9★ Rating",
  },
  {
    id: "analytics-dashboard",
    filterId: "ui-ux-design",
    title: "SaaS Analytics Dashboard",
    category: "UI/UX Design",
    image: "/images/portfolio-dashboard.jpg",
    href: "/contact",
    metric: "2× Faster Ops",
  },
  {
    id: "enterprise-portal",
    filterId: "web-development",
    title: "Enterprise Client Portal",
    category: "Web Development",
    image: "/images/team-collab.jpg",
    href: "/contact",
    metric: "99.9% Uptime",
  },
  {
    id: "design-system",
    filterId: "ui-ux-design",
    title: "Design System v3",
    category: "UI/UX Design",
    image: "/images/blog-workspace.jpg",
    href: "/contact",
    metric: "120+ Components",
  },
  {
    id: "cloud-commerce",
    filterId: "cloud-solutions",
    title: "Cloud Commerce Engine",
    category: "Cloud Solutions",
    image: "/images/hero-illustration.jpg",
    href: "/contact",
    metric: "0.8s LCP",
  },
];
