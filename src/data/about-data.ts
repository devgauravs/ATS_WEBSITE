export interface AboutStat {
  id: string;
  value: string;
  label: string;
}

export interface MissionVisionItem {
  id: string;
  title: string;
  description: string;
  icon: "target" | "sparkles";
}

export interface CoreValueItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const ABOUT_STATS: AboutStat[] = [
  { id: "experience", value: "8+", label: "Years Experience" },
  { id: "projects", value: "10K+", label: "Projects Delivered" },
  { id: "clients", value: "Global", label: "Client Base" },
  { id: "support", value: "24/7", label: "Dedicated Support" },
];

export const MISSION_VISION: MissionVisionItem[] = [
  {
    id: "mission",
    title: "Our Mission",
    description:
      "To empower businesses with reliable, human-centered digital products that accelerate measurable growth and simplify operations.",
    icon: "target",
  },
  {
    id: "vision",
    title: "Our Vision",
    description:
      "To be the most trusted long-term IT partner for ambitious teams across India and global markets.",
    icon: "sparkles",
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: "transparency",
    number: "01",
    title: "Transparency",
    description: "Clear milestones & honest updates.",
  },
  {
    id: "quality",
    number: "02",
    title: "Quality First",
    description: "Clean, tested, scalable code.",
  },
  {
    id: "ownership",
    number: "03",
    title: "Ownership",
    description: "Your success is our benchmark.",
  },
  {
    id: "innovation",
    number: "04",
    title: "Innovation",
    description: "Modern tools without hype.",
  },
];
