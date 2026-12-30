export const APP_ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  portfolio: "/portfolio",
  internship: "/internship",
  careers: "/careers",
  blog: "/blog",
  contact: "/contact",
  privacyPolicy: "/privacy-policy",
  terms: "/terms",
  disclaimer: "/disclaimer",
} as const;

export const QUERY_STALE_TIME_MS = 60 * 1000;
export const QUERY_GC_TIME_MS = 5 * 60 * 1000;
export const API_TIMEOUT_MS = 15 * 1000;

export const QUERY_KEYS = {
  health: ["health"] as const,
} as const;
