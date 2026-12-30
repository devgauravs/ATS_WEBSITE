export interface BlogArticle {
  id: string;
  category: string;
  filterId: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const BLOG_CATEGORIES = [
  { id: "all", label: "All Articles" },
  { id: "web-dev", label: "Web Dev" },
  { id: "mobile", label: "Mobile" },
  { id: "ui-ux", label: "UI/UX" },
  { id: "marketing", label: "Marketing" },
] as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "web-trends-2026",
    category: "Web Dev",
    filterId: "web-dev",
    title: "Top 10 Web Development Trends in 2026",
    excerpt:
      "A practical breakdown of Next.js App Router patterns, performance budgets, and AI-assisted workflows shaping modern teams.",
    date: "Dec 20, 2026",
    readTime: "6 min read",
    image: "/images/portfolio-ecommerce.jpg",
    featured: true,
  },
  {
    id: "mobile-apps-growth",
    category: "Mobile",
    filterId: "mobile",
    title: "Why Mobile Apps Are Essential for Businesses",
    excerpt:
      "How native-feel mobile experiences boost customer retention and revenue.",
    date: "Dec 12, 2026",
    readTime: "5 min read",
    image: "/images/portfolio-fitness.jpg",
  },
  {
    id: "ui-ux-engagement",
    category: "UI/UX",
    filterId: "ui-ux",
    title: "UI/UX Tips to Improve User Engagement",
    excerpt:
      "Simple hierarchy, spacing, and feedback rules that lift usability.",
    date: "Dec 05, 2026",
    readTime: "4 min read",
    image: "/images/blog-workspace.jpg",
  },
  {
    id: "executive-dashboards",
    category: "UI/UX",
    filterId: "ui-ux",
    title: "Designing Dashboards Executives Actually Use",
    excerpt: "Cut visual noise and surface actionable KPIs at a glance.",
    date: "Nov 28, 2026",
    readTime: "5 min read",
    image: "/images/portfolio-dashboard.jpg",
  },
  {
    id: "weekly-sprints",
    category: "Web Dev",
    filterId: "web-dev",
    title: "How Weekly Sprints Keep Projects On Time",
    excerpt: "Transparent milestones, demos, and steady delivery cadence.",
    date: "Nov 19, 2026",
    readTime: "4 min read",
    image: "/images/team-collab.jpg",
  },
  {
    id: "cloud-checklist",
    category: "Web Dev",
    filterId: "web-dev",
    title: "Checklist for Scalable Cloud Deployments",
    excerpt: "CI/CD, observability, TLS, and uptime practices for launch.",
    date: "Nov 10, 2026",
    readTime: "6 min read",
    image: "/images/hero-illustration.jpg",
  },
  {
    id: "cwv-ecommerce",
    category: "Marketing",
    filterId: "marketing",
    title: "Core Web Vitals Guide for E-Commerce",
    excerpt: "Why fast LCP and zero CLS directly boost organic rankings.",
    date: "Nov 02, 2026",
    readTime: "5 min read",
    image: "/images/portfolio-ecommerce.jpg",
  },
];
