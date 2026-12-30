export interface InternshipTrack {
  id: string;
  title: string;
  description: string;
  icon: "code" | "smartphone" | "palette" | "megaphone" | "cloud" | "check";
}

export interface InternshipPerk {
  id: string;
  title: string;
  description: string;
  icon: "star" | "target" | "check" | "trending";
}

export const INTERNSHIP_TRACKS: InternshipTrack[] = [
  {
    id: "web",
    title: "Full-Stack Web Dev",
    description: "Next.js, React, Node.js, REST APIs & Git workflows.",
    icon: "code",
  },
  {
    id: "mobile",
    title: "Mobile App Dev",
    description: "Flutter & React Native UI, APIs & store publishing.",
    icon: "smartphone",
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description: "Figma, wireframing, prototyping & design systems.",
    icon: "palette",
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    description: "SEO, content, paid campaigns & analytics.",
    icon: "megaphone",
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description: "Docker, CI/CD, Linux & cloud deployment basics.",
    icon: "cloud",
  },
  {
    id: "qa",
    title: "QA & Testing",
    description: "Manual testing, Playwright & Vitest automation.",
    icon: "check",
  },
];

export const INTERNSHIP_PERKS: InternshipPerk[] = [
  {
    id: "live",
    title: "Live Projects",
    description: "Practical portfolio work",
    icon: "star",
  },
  {
    id: "mentorship",
    title: "Mentorship",
    description: "1:1 senior code reviews",
    icon: "target",
  },
  {
    id: "certificate",
    title: "Certificate",
    description: "Verified completion letter",
    icon: "check",
  },
  {
    id: "readiness",
    title: "Job Readiness",
    description: "Interview & resume prep",
    icon: "trending",
  },
];
