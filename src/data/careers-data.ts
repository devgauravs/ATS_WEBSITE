export interface CareerPerk {
  id: string;
  title: string;
  description: string;
  icon: "zap" | "target" | "star" | "check";
}

export interface OpenRole {
  id: string;
  title: string;
  department: string;
  meta: string;
}

export const CAREER_PERKS: CareerPerk[] = [
  {
    id: "growth",
    title: "Growth Culture",
    description: "Learn modern stacks daily",
    icon: "zap",
  },
  {
    id: "team",
    title: "Supportive Team",
    description: "Collaborative environment",
    icon: "target",
  },
  {
    id: "ownership",
    title: "Real Ownership",
    description: "Impact client products",
    icon: "star",
  },
  {
    id: "balance",
    title: "Work-Life Balance",
    description: "Flexible & respectful",
    icon: "check",
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: "nextjs-dev",
    title: "Senior Next.js / React Developer",
    department: "Engineering",
    meta: "Mohali · Full-Time",
  },
  {
    id: "mobile-dev",
    title: "Flutter / React Native Developer",
    department: "Mobile",
    meta: "Mohali · Full-Time",
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Product Designer",
    department: "Design",
    meta: "Mohali · Full-Time",
  },
  {
    id: "seo-specialist",
    title: "Digital Marketing & SEO Specialist",
    department: "Marketing",
    meta: "Mohali · Full-Time",
  },
  {
    id: "qa-engineer",
    title: "QA Automation Engineer",
    department: "Quality",
    meta: "Mohali · Full-Time",
  },
];
