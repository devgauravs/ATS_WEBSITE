import {
  CheckCircle2,
  Cloud,
  Code2,
  Headphones,
  LayoutGrid,
  Palette,
  PenLine,
  Play,
  Smartphone,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  Card,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import type { DetailIconKey, ServiceFeature } from "@/data/service-details";

const iconMap: Record<DetailIconKey, typeof Code2> = {
  code: Code2,
  zap: Zap,
  layout: LayoutGrid,
  cloud: Cloud,
  check: CheckCircle2,
  headphones: Headphones,
  smartphone: Smartphone,
  palette: Palette,
  target: Target,
  play: Play,
  trending: TrendingUp,
  pen: PenLine,
};

interface ServiceFeaturesSectionProps {
  features: ServiceFeature[];
}

export function ServiceFeaturesSection({
  features,
}: ServiceFeaturesSectionProps) {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Key Capabilities"
            title="What’s Included"
            align="center"
            className="mb-10"
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];

            return (
              <Reveal key={feature.title} delay={index * 70} className="h-full">
                <Card interactive padding="lg" className="group h-full">
                  <div className="w-[52px] h-[52px] rounded-[15px] bg-icon-soft text-primary flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-[19px] font-bold text-navy mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-muted">
                    {feature.description}
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
