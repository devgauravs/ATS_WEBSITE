import { Sparkles, Target } from "lucide-react";
import {
  Card,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import { MISSION_VISION, type MissionVisionItem } from "@/data/about-data";

const icons: Record<MissionVisionItem["icon"], typeof Target> = {
  target: Target,
  sparkles: Sparkles,
};

export function AboutMissionSection() {
  return (
    <Section tone="gradient" className="border-y border-border-soft">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Top-Notch Software Development and Digital Transformation"
            align="center"
            className="mb-10"
          />
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {MISSION_VISION.map((item, index) => {
            const Icon = icons[item.icon];

            return (
              <Reveal key={item.id} delay={index * 100} className="h-full">
                <Card interactive padding="lg" className="group h-full">
                  <div className="w-[52px] h-[52px] rounded-[15px] bg-icon-soft text-primary flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-[22px] font-bold text-navy mb-2">
                    {item.title}
                  </h2>
                  <p className="text-[15px] leading-[1.6] text-muted">
                    {item.description}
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
