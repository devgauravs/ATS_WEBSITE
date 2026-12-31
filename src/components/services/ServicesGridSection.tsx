import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  Layers,
  Megaphone,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Card, Container, Reveal, Section } from "@/components/ui";
import { SERVICE_CATALOG, type ServiceCatalogItem } from "@/data/services-data";
import { SERVICE_CATALOG_MORE } from "@/data/services-catalog-more";
import { cn } from "@/lib/utils";

const iconMap: Record<ServiceCatalogItem["icon"], typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  palette: Palette,
  megaphone: Megaphone,
  cloud: Cloud,
  layers: Layers,
  server: Server,
  shield: ShieldCheck,
};

const ALL_CATALOG_SERVICES = [...SERVICE_CATALOG, ...SERVICE_CATALOG_MORE];

export function ServicesGridSection() {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
          {ALL_CATALOG_SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            const isLastOdd = index === ALL_CATALOG_SERVICES.length - 1;

            return (
              <Reveal
                key={service.id}
                delay={index * 60}
                className={cn("h-full", isLastOdd && "lg:col-span-2")}
              >
                <Card
                  interactive
                  padding="lg"
                  className="group h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="w-[54px] h-[54px] rounded-[16px] bg-icon-soft text-primary flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[12.5px] font-extrabold tracking-[0.06em] text-primary bg-primary-soft px-3 py-1 rounded-full">
                        Service {service.number}
                      </span>
                    </div>

                    <h2 className="text-[22px] font-bold text-navy mb-2">
                      {service.title}
                    </h2>
                    <p className="text-[14.5px] leading-[1.6] text-muted mb-5">
                      {service.description}
                    </p>

                    <ul
                      className={cn(
                        "grid gap-2.5 list-none border-t border-border-soft pt-4",
                        isLastOdd
                          ? "sm:grid-cols-2 lg:grid-cols-3"
                          : "sm:grid-cols-1"
                      )}
                    >
                      {service.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] leading-[20px] text-navy/90"
                        >
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={service.href}
                    className="mt-6 self-start inline-flex items-center gap-1.5 text-[14px] font-bold text-primary hover:underline"
                  >
                    {service.ctaLabel}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
