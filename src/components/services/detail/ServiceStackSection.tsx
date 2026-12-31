import {
  Badge,
  Card,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import type { ServiceDetail } from "@/data/service-details";

interface ServiceStackSectionProps {
  service: ServiceDetail;
}

export function ServiceStackSection({ service }: ServiceStackSectionProps) {
  const variants = ["primary", "cyan", "neutral"] as const;

  return (
    <Section tone="gradient" className="border-y border-border-soft">
      <Container className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-12">
        <Reveal direction="left">
          <SectionHeading
            eyebrow="Technologies"
            title="Modern Stack & Tools"
            description="Battle-tested technologies chosen for performance, security, and long-term maintainability."
          />
          <div className="mt-6 flex flex-wrap gap-2.5">
            {service.stack.map((tech, index) => (
              <Badge key={tech} variant={variants[index % 3]}>
                {tech}
              </Badge>
            ))}
          </div>
        </Reveal>

        <Reveal direction="scale" delay={100}>
          <Card padding="lg" className="text-center py-9 sm:py-10">
            <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-primary">
              {service.outcomeTitle}
            </div>
            <div className="text-[46px] sm:text-[58px] leading-[1.1] font-extrabold tracking-[-0.03em] text-navy my-2">
              <span className="ats-hero-gradient-flow">
                {service.outcomeValue}
              </span>
            </div>
            <p className="text-[14.5px] text-muted max-w-[380px] mx-auto">
              {service.outcomeSubtitle}
            </p>
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}
