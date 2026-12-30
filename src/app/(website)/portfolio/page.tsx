import type { Metadata } from "next";
import { CtaBannerSection } from "@/components/home";
import {
  PortfolioGallerySection,
  PortfolioHeroSection,
} from "@/components/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore selected web development, mobile app, UI/UX design, and cloud solution projects built by Arthtech Supports.",
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHeroSection />
      <PortfolioGallerySection />
      <CtaBannerSection
        title="Have a Similar Project in Mind?"
        description="Let’s build your next success story together."
        buttonLabel="Get a Quote"
        buttonHref="/contact"
      />
    </>
  );
}
