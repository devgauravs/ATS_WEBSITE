import {
  Card,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import { ENGAGEMENT_STEPS } from "@/data/services-data";

export function ServicesProcessSection() {
  return (
    <Section tone="gradient" className="border-y border-border-soft">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Process"
            title="How Every Engagement Works"
            align="center"
            className="mb-10"
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {ENGAGEMENT_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 80} className="h-full">
              <Card
                interactive
                padding="md"
                className="group h-full text-center"
              >
                <div className="w-[52px] h-[52px] rounded-[15px] bg-icon-soft text-primary font-extrabold text-[17px] flex items-center justify-center mx-auto mb-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                  {step.number}
                </div>
                <h3 className="text-[17px] font-bold text-navy">
                  {step.title}
                </h3>
                <p className="text-[13.5px] text-muted mt-1">
                  {step.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
