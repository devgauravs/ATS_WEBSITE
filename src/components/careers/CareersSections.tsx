import { CheckCircle2, Star, Target, Zap } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Container,
  Section,
  SectionHeading,
} from "@/components/ui";
import { CAREER_PERKS, OPEN_ROLES, type CareerPerk } from "@/data/careers-data";

const perkIcons: Record<CareerPerk["icon"], typeof Zap> = {
  zap: Zap,
  target: Target,
  star: Star,
  check: CheckCircle2,
};

export function CareersPerksSection() {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Life at ATS"
          title="Why You’ll Love Working Here"
          align="center"
          className="mb-10"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {CAREER_PERKS.map((perk) => {
            const Icon = perkIcons[perk.icon];
            return (
              <Card
                key={perk.id}
                interactive
                padding="md"
                className="text-center"
              >
                <div className="w-[52px] h-[52px] rounded-[15px] bg-gradient-to-br from-[#E8F2FF] to-[#D9EEFF] text-primary flex items-center justify-center mx-auto mb-3.5">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-[17px] font-bold text-navy">
                  {perk.title}
                </h2>
                <p className="text-[13.5px] text-muted mt-1">
                  {perk.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export function CareersRolesSection() {
  return (
    <Section id="roles" tone="gradient" className="border-y border-border-soft">
      <Container>
        <SectionHeading
          eyebrow="Open Positions"
          title="Current Opportunities"
          className="mb-8"
        />
        <div className="flex flex-col gap-3.5">
          {OPEN_ROLES.map((role) => (
            <Card
              key={role.id}
              interactive
              padding="md"
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5"
            >
              <div>
                <h3 className="text-[18px] sm:text-[19px] font-bold text-navy">
                  {role.title}
                </h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge variant="primary">{role.department}</Badge>
                  <Badge variant="neutral">{role.meta}</Badge>
                </div>
              </div>
              <Button
                href="/contact"
                size="sm"
                showArrow
                className="self-start sm:self-center shrink-0"
              >
                Apply Now
              </Button>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
