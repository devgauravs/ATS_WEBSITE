import Image from "next/image";
import { Breadcrumb, Button, Container } from "@/components/ui";
import type { ServiceDetail } from "@/data/service-details";

interface ServiceDetailHeroProps {
  service: ServiceDetail;
}

export function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  return (
    <section className="hero-bg border-b border-border-soft py-12 sm:py-16 lg:py-[68px] overflow-hidden">
      <Container className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-12">
        <div>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.name },
            ]}
            className="mb-4"
          />
          <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-primary mb-3">
            <span>{service.eyebrow}</span>
            <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
          </div>
          <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.14] font-extrabold tracking-[-0.03em] text-navy">
            {service.name}
          </h1>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-muted max-w-[540px]">
            {service.lead}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button href="/contact" showArrow>
              Get a Quote
            </Button>
            <Button href="/portfolio" variant="secondary">
              View Case Studies
            </Button>
          </div>
        </div>

        <div className="relative aspect-[16/10] rounded-[24px] overflow-hidden border-4 border-white shadow-[0_26px_56px_-22px_rgba(124,42,232,0.24)] bg-light-blue">
          <Image
            src={service.heroImage}
            alt={service.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
