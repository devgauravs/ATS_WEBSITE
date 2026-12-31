export interface ServiceGlassTheme {
  accent: string;
  accentSoft: string;
  glowA: string;
  glowB: string;
  tokenName: string;
  highlights: readonly string[];
}

export const SERVICE_GLASS_THEMES: Record<string, ServiceGlassTheme> = {
  "web-dev": {
    accent: "#3F5EFF",
    accentSoft: "rgba(63, 94, 255, 0.16)",
    glowA: "rgba(63, 94, 255, 0.34)",
    glowB: "rgba(143, 164, 255, 0.26)",
    tokenName: "sapphire",
    highlights: [
      "Responsive custom layouts & UI",
      "Next.js, React & modern APIs",
      "SEO-ready & fast performance",
    ],
  },
  "mobile-dev": {
    accent: "#0D9488",
    accentSoft: "rgba(20, 184, 166, 0.16)",
    glowA: "rgba(20, 184, 166, 0.32)",
    glowB: "rgba(94, 234, 212, 0.24)",
    tokenName: "mint",
    highlights: [
      "Native Android & iOS solutions",
      "Cross-platform app architecture",
      "Store launch & post-launch support",
    ],
  },
  "ui-ux": {
    accent: "#8D48EC",
    accentSoft: "rgba(141, 72, 236, 0.16)",
    glowA: "rgba(141, 72, 236, 0.34)",
    glowB: "rgba(0, 194, 243, 0.22)",
    tokenName: "violet",
    highlights: [
      "User research & wireframing",
      "Interactive Figma prototypes",
      "Design systems & usability QA",
    ],
  },
  "digital-marketing": {
    accent: "#F04E45",
    accentSoft: "rgba(240, 78, 69, 0.16)",
    glowA: "rgba(255, 94, 87, 0.32)",
    glowB: "rgba(245, 158, 11, 0.24)",
    tokenName: "coral",
    highlights: [
      "SEO & search ranking strategies",
      "Performance ads & lead funnels",
      "Analytics tracking & reporting",
    ],
  },
};

export const DEFAULT_GLASS_THEME = SERVICE_GLASS_THEMES["web-dev"];
