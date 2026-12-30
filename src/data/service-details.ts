import { CORE_SERVICE_DETAILS } from "@/data/service-details-core";
import { GROWTH_SERVICE_DETAILS } from "@/data/service-details-growth";
import type { ServiceDetail } from "@/data/service-detail-types";

export const ALL_SERVICE_DETAILS: ServiceDetail[] = [
  ...CORE_SERVICE_DETAILS,
  ...GROWTH_SERVICE_DETAILS,
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return ALL_SERVICE_DETAILS.find((service) => service.slug === slug);
}

export type {
  DetailIconKey,
  ServiceDetail,
  ServiceFeature,
} from "./service-detail-types";
