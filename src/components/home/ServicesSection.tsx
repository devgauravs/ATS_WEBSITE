import { Code2, Megaphone, Palette, Smartphone } from "lucide-react";
import {
  Card,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import { HOME_SERVICES } from "@/data/home-data";

const serviceIcons: Record<string, typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  palette: Palette,
  megaphone: Megaphone,
};

export function ServicesSection() {
  return (
    <Section id="services" className="py-[72px] md:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="What We Offer"
            align="center"
            className="mb-10"
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOME_SERVICES.map((service, index) => {
            const Icon = serviceIcons[service.iconName] ?? Code2;

            return (
              <Reveal key={service.id} delay={index * 80} className="h-full">
                <Card
                  interactive
                  padding="none"
                  className="group h-full bg-gradient-to-b from-[#F8FBFF] to-white px-6 py-8 text-center rounded-[22px]"
                >
                  <div className="w-[62px] h-[62px] rounded-[18px] bg-gradient-to-br from-[#E8F2FF] to-[#D9EEFF] text-primary flex items-center justify-center mx-auto mb-5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-[18.5px] leading-[25px] font-bold text-navy mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-[14px] leading-[22px] text-muted">
                    {service.description}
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
