import type { Metadata } from "next";
import { CtaBannerSection } from "@/components/home";
import {
  InternshipHeroSection,
  InternshipPerksSection,
  InternshipTracksSection,
} from "@/components/internship/InternshipSections";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Internship",
  description:
    "Join hands-on 6-week and 6-month industrial training internships in Web Development, Mobile Apps, UI/UX, Marketing, Cloud, and QA at Arthtech Supports.",
};

export default function InternshipPage() {
  return (
    <>
      <InternshipHeroSection />
      <InternshipTracksSection />
      <InternshipPerksSection />
      <CtaBannerSection
        title="Ready to Start Your Internship?"
        description={`Send your resume to ${SITE_CONFIG.hrEmail} or apply online.`}
        buttonLabel="Apply Now"
        buttonHref="/contact"
      />
    </>
  );
}
