import type { MetadataRoute } from "next";
import { publicEnv } from "@/config/env";
import { ALL_SERVICE_DETAILS } from "@/data/service-details";
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = publicEnv.NEXT_PUBLIC_SITE_URL;
  const staticRoutes: Array<{ path: string; priority: number }> = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/services", priority: 0.9 },
    { path: "/portfolio", priority: 0.8 },
    { path: "/internship", priority: 0.75 },
    { path: "/careers", priority: 0.75 },
    { path: "/blog", priority: 0.8 },
    { path: "/contact", priority: 0.85 },
    { path: "/quote", priority: 0.85 },
  ];

  return [
    ...staticRoutes.map(({ path, priority }) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...ALL_SERVICE_DETAILS.map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
