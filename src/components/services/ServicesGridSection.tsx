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
import { Card, Container, Section } from "@/components/ui";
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
          {ALL_SERVICES.map((service) => {
            const Icon = iconMap[service.icon];

            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group block h-full"
              >
                <Card
                  interactive
                  padding="lg"
                  className="h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="w-[52px] h-[52px] rounded-[15px] bg-gradient-to-br from-[#E8F2FF] to-[#D9EEFF] text-primary flex items-center justify-center mb-4">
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
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Card>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
