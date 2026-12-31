import Link from "next/link";
import {
  ArrowRight,
  Cloud,
  Code2,
  Layers,
  Megaphone,
  Palette,
  Smartphone,
} from "lucide-react";
import { Card, Container, Reveal, Section } from "@/components/ui";
import { ALL_SERVICES, type ServiceIconKey } from "@/data/services-data";

const iconMap: Record<ServiceIconKey, typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  palette: Palette,
  megaphone: Megaphone,
  cloud: Cloud,
  layers: Layers,
};

export function ServicesGridSection() {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];

            return (
              <Reveal key={service.id} delay={index * 70} className="h-full">
                <Link
                  href={`/services/${service.slug}`}
                  className="group block h-full"
                >
                  <Card
                    interactive
                    padding="lg"
                    className="h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-[52px] h-[52px] rounded-[15px] bg-icon-soft text-primary flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h2 className="text-[20px] font-bold text-navy mb-2">
                        {service.title}
                      </h2>
                      <p className="text-[14.5px] leading-[1.6] text-muted">
                        {service.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-primary">
                      Learn More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Card>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
