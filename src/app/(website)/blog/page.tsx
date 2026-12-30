import type { Metadata } from "next";
import { BlogGridSection } from "@/components/blog/BlogGridSection";
import { CtaBannerSection } from "@/components/home";
import { CenteredPageHero } from "@/components/shared";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Practical guides and articles on web engineering, mobile apps, UI/UX design, cloud architecture, and digital growth.",
};

export default function BlogPage() {
  return (
    <>
      <CenteredPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        eyebrow="Latest Insights"
        title="Articles, Guides & Tech Perspectives"
        description="Practical lessons on web engineering, mobile apps, UI/UX design, and digital growth."
      />
      <BlogGridSection />
      <CtaBannerSection
        title="Have a Topic or Project Idea?"
        description="Reach out to our editorial & engineering team today."
      />
    </>
  );
}
