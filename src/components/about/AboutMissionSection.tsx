import { Sparkles, Target } from "lucide-react";
import { Card, Container, Section } from "@/components/ui";
import { MISSION_VISION, type MissionVisionItem } from "@/data/about-data";

const icons: Record<MissionVisionItem["icon"], typeof Target> = {
  target: Target,
  sparkles: Sparkles,
};

export function AboutMissionSection() {
  return (
    <Section tone="gradient" className="border-y border-border-soft">
      <Container className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
        {MISSION_VISION.map((item) => {
          const Icon = icons[item.icon];

          return (
            <Card key={item.id} interactive padding="lg">
              <div className="w-[52px] h-[52px] rounded-[15px] bg-gradient-to-br from-[#E8F2FF] to-[#D9EEFF] text-primary flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="text-[22px] font-bold text-navy mb-2">
                {item.title}
              </h2>
              <p className="text-[15px] leading-[1.6] text-muted">
                {item.description}
              </p>
            </Card>
          );
        })}
      </Container>
    </Section>
  );
}
