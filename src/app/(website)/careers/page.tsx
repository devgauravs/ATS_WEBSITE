import type { Metadata } from "next";
import {
  CareersPerksSection,
  CareersRolesSection,
} from "@/components/careers/CareersSections";
import { CtaBannerSection } from "@/components/home";
import { CenteredPageHero } from "@/components/shared";
import { Button } from "@/components/ui";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore engineering, mobile, design, marketing, and QA job openings at Arthtech Supports in Mohali, Punjab.",
};

export default function CareersPage() {
  return (
    <>
      <CenteredPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        eyebrow="Join Our Team"
        title="Build Meaningful Software With People Who Care"
        description="We’re growing our engineering, design, and marketing team in Mohali, Punjab. Explore open roles below."
      >
        <Button href="#roles" showArrow>
          View Open Roles
        </Button>
      </CenteredPageHero>
      <CareersPerksSection />
      <CareersRolesSection />
      <CtaBannerSection
        title="Don’t See Your Role?"
        description={`Send your resume to ${SITE_CONFIG.hrEmail} — we’d love to hear from you.`}
        buttonLabel="Send Resume"
        buttonHref={`mailto:${SITE_CONFIG.hrEmail}`}
      />
    </>
  );
}
