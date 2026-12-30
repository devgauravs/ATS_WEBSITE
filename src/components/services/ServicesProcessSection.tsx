import { Card, Container, Section, SectionHeading } from "@/components/ui";
import { ENGAGEMENT_STEPS } from "@/data/services-data";

export function ServicesProcessSection() {
  return (
    <Section tone="gradient" className="border-y border-border-soft">
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="How Every Engagement Works"
          align="center"
          className="mb-10"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {ENGAGEMENT_STEPS.map((step) => (
            <Card
              key={step.number}
              interactive
              padding="md"
              className="text-center"
            >
              <div className="w-[52px] h-[52px] rounded-[15px] bg-gradient-to-br from-[#E8F2FF] to-[#D9EEFF] text-primary font-extrabold text-[17px] flex items-center justify-center mx-auto mb-3.5">
                {step.number}
              </div>
              <h3 className="text-[17px] font-bold text-navy">{step.title}</h3>
              <p className="text-[13.5px] text-muted mt-1">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
