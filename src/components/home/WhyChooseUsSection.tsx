import { Headphones, Rocket, Users, Zap } from "lucide-react";
import {
  Button,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import { WHY_CHOOSE_ITEMS, type WhyReason } from "@/data/home-data";
import { cn } from "@/lib/utils";

const whyIcons: Record<WhyReason["icon"], typeof Rocket> = {
  rocket: Rocket,
  users: Users,
  zap: Zap,
  headphones: Headphones,
};

export function WhyChooseUsSection() {
  return (
    <Section
      id="why-us"
      tone="gradient"
      className="py-[72px] md:py-20 overflow-hidden"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] items-center gap-10 lg:gap-11">
        <Reveal direction="left">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Arthtech Supports?"
            description="We combine technology, creativity and commitment to deliver the best for your business."
          />
          <Button href="/portfolio" size="sm" showArrow className="mt-6">
            Know More
          </Button>
        </Reveal>

        <Reveal direction="scale" delay={120}>
          <div className="bg-white/88 backdrop-blur-md border border-white rounded-[22px] shadow-ats-card grid grid-cols-2 md:grid-cols-4 py-8 px-3">
            {WHY_CHOOSE_ITEMS.map((item, index) => {
              const Icon = whyIcons[item.icon];

              return (
                <div
                  key={item.id}
                  className={cn(
                    "group text-center px-3.5 py-2",
                    index > 0 && "md:border-l md:border-border-soft"
                  )}
                >
                  <div className="relative w-[52px] h-[52px] rounded-[16px] bg-icon-soft flex items-center justify-center mx-auto mb-3.5 overflow-hidden transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105">
                    <span
                      aria-hidden="true"
                      className={`ats-step-fill-${index} absolute inset-0 rounded-[16px] bg-brand-gradient shadow-[0_10px_22px_-6px_rgba(124,42,232,0.45)]`}
                    />
                    <Icon
                      className={`ats-step-icon-${index} relative z-10 w-6 h-6 text-primary`}
                    />
                  </div>
                  <h4 className="text-[15px] leading-[21px] font-bold text-navy">
                    {item.titleLines[0]}
                    <br />
                    {item.titleLines[1]}
                  </h4>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
