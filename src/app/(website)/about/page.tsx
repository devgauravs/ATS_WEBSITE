import type { Metadata } from "next";
import {
  AboutHeroSection,
  AboutMissionSection,
  AboutStatsSection,
  AboutValuesSection,
} from "@/components/about";
import { CtaBannerSection } from "@/components/home";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Arthtech Supports — our mission, vision, core values, and global IT solutions expertise.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <AboutStatsSection />
      <AboutMissionSection />
      <AboutValuesSection />
      <CtaBannerSection
        title="Want to Know Us Better?"
        description="Connect with our team in Mohali or schedule a discovery call."
      />
    </>
  );
}
