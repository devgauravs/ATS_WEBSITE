import {
  BlogSection,
  CtaBannerSection,
  HeroSection,
  PortfolioSection,
  ProcessSection,
  ServicesSection,
  TestimonialsSection,
  TrustMetricsSection,
  WhoWeAreSection,
  WhyChooseUsSection,
} from "@/components/home";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustMetricsSection />
      <WhoWeAreSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <PortfolioSection />
      <ProcessSection />
      <TestimonialsSection />
      <BlogSection />
      <CtaBannerSection />
    </>
  );
}
