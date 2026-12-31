import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { CenteredPageHero, CountUpValue } from "@/components/shared";
import { Card, Container, Reveal, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a tailored project estimate and roadmap for Web Development, Mobile Apps, UI/UX Design, Digital Marketing, or Cloud Solutions.",
};

export default function QuotePage() {
  return (
    <>
      <CenteredPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Get a Quote" }]}
        eyebrow="Free Project Estimate"
        title="Get a Tailored Proposal & Quote"
        description="Share your scope, timeline, and budget range—our architects will reply with a clear estimate."
      />

      <Section className="py-12 md:py-16">
        <Container className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-8 items-start">
          <Reveal direction="left">
            <QuoteForm />
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal delay={80}>
              <Card
                interactive
                padding="lg"
                className="bg-gradient-to-b from-[#FAF8FF] to-white"
              >
                <h2 className="text-[19px] font-bold text-navy mb-3.5">
                  What Happens Next?
                </h2>
                <ul className="flex flex-col gap-3.5 text-[14px] text-muted list-none">
                  <li>
                    <strong className="text-navy">1. Review (24h)</strong> — We
                    assess your goals &amp; scope.
                  </li>
                  <li>
                    <strong className="text-navy">2. Discovery Call</strong> —
                    Quick alignment call with a lead.
                  </li>
                  <li>
                    <strong className="text-navy">3. Clear Proposal</strong> —
                    Timeline, milestones &amp; fixed quote.
                  </li>
                </ul>
              </Card>
            </Reveal>

            <Reveal delay={160}>
              <Card interactive padding="md" className="group">
                <div className="w-12 h-12 rounded-[14px] bg-icon-soft text-primary flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-[17px] font-bold text-navy">
                  NDA Available
                </h3>
                <p className="text-[13.5px] text-muted mt-1">
                  Your ideas and source code remain 100% confidential.
                </p>
              </Card>
            </Reveal>

            <Reveal delay={240}>
              <Card interactive padding="md">
                <strong className="block text-[30px] font-extrabold leading-tight">
                  <span className="ats-hero-gradient-flow">
                    <CountUpValue value="120+" durationMs={1500} />
                  </span>
                </strong>
                <span className="text-[13.5px] text-muted">
                  Projects delivered worldwide · 10+ years
                </span>
              </Card>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
