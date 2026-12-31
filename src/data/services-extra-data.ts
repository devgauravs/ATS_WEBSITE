export interface TechStackCategory {
  id: string;
  title: string;
  items: readonly string[];
}

export interface ProofOfWorkItem {
  id: string;
  project: string;
  stack: string;
}

export const TECH_STACK_CATEGORIES: TechStackCategory[] = [
  {
    id: "mobile-stack",
    title: "Mobile Application Development",
    items: [
      "React Native",
      "Flutter",
      "Expo",
      "Android & iOS",
      "JavaScript & TypeScript",
      "Native Android (Kotlin, Java) & iOS (Swift & SwiftUI)",
    ],
  },
  {
    id: "frontend-stack",
    title: "Frontend Development",
    items: [
      "React.js",
      "Next.js",
      "Vue.js",
      "JavaScript",
      "TypeScript",
      "Redux & Redux Toolkit",
    ],
  },
  {
    id: "backend-stack",
    title: "Backend Development",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "Flask",
      "RESTful APIs",
      "JWT & OAuth Authentication",
    ],
  },
  {
    id: "database-stack",
    title: "Database & Data Management",
    items: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Firebase",
      "Offline-First Database Architecture",
    ],
  },
  {
    id: "cloud-stack",
    title: "Cloud & Infrastructure",
    items: [
      "Amazon Web Services (AWS)",
      "Google Cloud Platform (GCP)",
      "Microsoft Azure",
      "AWS EC2 & S3",
      "Firebase Cloud Services",
      "CI/CD & Cloud Deployment",
    ],
  },
  {
    id: "tools-stack",
    title: "Development Tools & Collaboration",
    items: [
      "GitHub",
      "GitLab",
      "Bitbucket",
      "Jira",
      "Confluence",
      "Slack",
      "Asana",
    ],
  },
  {
    id: "testing-stack",
    title: "Testing & Quality Assurance",
    items: [
      "Android Application Testing",
      "iOS Application Testing",
      "Manual & Functional Testing",
      "API Testing",
      "Regression Testing",
      "Automation Testing",
      "Crashlytics & Application Monitoring",
    ],
  },
];

export const PROOF_OF_WORK_PROJECTS: ProofOfWorkItem[] = [
  {
    id: "banking",
    project: "Banking / Insurance / Investment",
    stack: "React Native, TypeScript, Redux, REST API, Secure Storage",
  },
  {
    id: "healthcare",
    project: "Healthcare records",
    stack: "React Native, Redux, SQLite, PostgreSQL, Firebase, Offline Sync",
  },
  {
    id: "ecommerce-uae",
    project: "E-commerce (UAE)",
    stack: "React Native, TypeScript, Node.js APIs",
  },
  {
    id: "edtech-1m",
    project: "EdTech (1M+ downloads)",
    stack: "React Native, Redux, Node.js, Express, MongoDB",
  },
  {
    id: "fitness",
    project: "Fitness / diabetes tracking",
    stack: "React Native, Redux, Node.js, Firebase",
  },
  {
    id: "social-us",
    project: "Social networking (US)",
    stack: "React Native (Expo), Redux, Node.js, Firebase",
  },
  {
    id: "real-estate-crypto",
    project: "Real estate + crypto payments",
    stack: "React.js, Node.js, USDT gateway, AWS EC2/S3, MongoDB",
  },
  {
    id: "luxury-ecommerce",
    project: "Luxury e-commerce",
    stack: "React Native, Redux, Node.js, Firebase, CI/CD",
  },
  {
    id: "edtech-10m",
    project: "EdTech (10M+ downloads)",
    stack: "Flutter, React Native custom packages",
  },
  {
    id: "maternity",
    project: "Health-tech / maternity care",
    stack: "React Native",
  },
];
