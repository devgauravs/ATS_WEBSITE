import type { Metadata } from "next";
import { CtaBannerSection } from "@/components/home";
import {
  ServicesGridSection,
  ServicesHeroSection,
  ServicesProcessSection,
} from "@/components/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Arthtech Supports services: Web Development, Mobile App Development, UI/UX Design, Digital Marketing, Cloud Solutions, and IT Consulting.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHeroSection />
      <ServicesGridSection />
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
