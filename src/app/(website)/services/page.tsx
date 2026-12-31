import type { Metadata } from "next";
import { CtaBannerSection } from "@/components/home";
import {
  ServicesGridSection,
  ServicesHeroSection,
  ServicesProcessSection,
  ServicesProofSection,
  ServicesTechStackSection,
} from "@/components/services";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore Arthtech Supports services: Mobile App Development, Web Development, Backend & API Development, UI/UX Design, Digital Marketing & SEO, Cloud Solutions & DevOps, and QA & Software Testing.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHeroSection />
      <ServicesGridSection />
      <ServicesTechStackSection />
      <ServicesProofSection />
      <ServicesProcessSection />
      <CtaBannerSection
        title="Not Sure Which Service Fits?"
        description="Let’s map the right technical roadmap together."
        buttonLabel="Get a Quote"
        buttonHref="/contact"
      />
    </>
  );
}
