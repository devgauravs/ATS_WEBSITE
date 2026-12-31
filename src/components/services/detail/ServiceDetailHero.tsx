import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Breadcrumb, Button, Container } from "@/components/ui";
import type { ServiceDetail } from "@/data/service-details";

interface ServiceDetailHeroProps {
  service: ServiceDetail;
}

export function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  return (
    <section className="relative hero-bg border-b border-border-soft py-12 sm:py-16 lg:py-[68px] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(157,57,255,0.16)_0%,rgba(0,213,253,0.1)_48%,transparent_72%)] animate-pulse-glow"
      />
      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-12">
        <div>
          <div className="animate-fade-up">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: service.name },
              ]}
              className="mb-4"
            />
          </div>
          <div
            style={{ animationDelay: "60ms" }}
            className="animate-fade-up inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-primary mb-3"
          >
            <span className="ats-hero-gradient-flow">{service.eyebrow}</span>
            <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
          </div>
          <h1
            style={{ animationDelay: "120ms" }}
            className="animate-fade-up text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.14] font-extrabold tracking-[-0.03em] text-navy"
          >
            <span className="ats-hero-gradient-flow">{service.name}</span>
          </h1>
          <p
            style={{ animationDelay: "180ms" }}
            className="animate-fade-up mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-muted max-w-[540px]"
          >
            {service.lead}
          </p>
          <div
            style={{ animationDelay: "240ms" }}
            className="animate-fade-up mt-7 flex flex-wrap items-center gap-3.5"
          >
            <Button href="/contact" showArrow>
              Get a Quote
            </Button>
            <Button href="/portfolio" variant="secondary">
              View Case Studies
            </Button>
          </div>
        </div>

        <div
          style={{ animationDelay: "140ms" }}
          className="animate-fade-scale relative"
        >
          <div
            aria-hidden="true"
            className="animate-pulse-glow pointer-events-none absolute -inset-4 rounded-[34px] bg-[radial-gradient(circle_at_30%_30%,rgba(0,213,253,0.18),rgba(157,57,255,0.14)_58%,transparent_100%)]"
          />
          <div className="animate-float relative aspect-[16/10] rounded-[24px] overflow-hidden border-4 border-white shadow-[0_26px_56px_-22px_rgba(124,42,232,0.24)] bg-light-blue">
            <Image
              src={service.heroImage}
              alt={service.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
          <div className="ats-drift-alt hidden sm:inline-flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-md border border-border-soft px-4 py-2 text-[12.5px] font-bold text-navy shadow-ats-card absolute -bottom-4 left-6 z-20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>
              {service.outcomeValue} · {service.outcomeTitle}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
