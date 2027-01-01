import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { CtaBannerSection } from "@/components/home";
import {
  ServiceDetailHero,
  ServiceFeaturesSection,
  ServiceShowcaseSection,
  ServiceStackSection,
} from "@/components/services/detail";
import { ALL_SERVICE_DETAILS, getServiceBySlug } from "@/data/service-details";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_SERVICE_DETAILS.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.name,
    description: service.lead,
  };
}

async function ServiceDetailContent({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <ServiceDetailHero service={service} />
      <ServiceFeaturesSection features={service.features} />
      <ServiceStackSection service={service} />
      <ServiceShowcaseSection service={service} />
      <CtaBannerSection
        title={`Start Your ${service.name} Project`}
        description="Tell us your goals and receive a clear roadmap & estimate."
      />
    </>
  );
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<PageSkeleton variant="services" />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
