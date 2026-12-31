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
  { id: "experience", value: "10+", label: "Years Experience" },
  { id: "projects", value: "120+", label: "Projects Delivered" },
  { id: "clients", value: "Global", label: "Client Base" },
  { id: "support", value: "24/7", label: "Dedicated Support" },
];

export const MISSION_VISION: MissionVisionItem[] = [
  {
    id: "trusted-partner",
    title: "Your Trusted Partner",
    description:
      "Arthtech Supports is built on a bedrock of trust and integrity.",
    icon: "target",
  },
  {
    id: "startup-solution",
    title: "Startup IT Solution & Business Development",
    description: "We've got you covered while you focus on your business.",
    icon: "sparkles",
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: "simplicity",
    number: "01",
    title: "Simplicity",
    description: "We are consultants in custom web development.",
  },
  {
    id: "social-good",
    number: "02",
    title: "Social Good",
    description: "Custom web application development and e-commerce.",
  },
  {
    id: "trust-partner",
    number: "03",
    title: "Trust Partner",
    description: "Website development and content management systems.",
  },
];
