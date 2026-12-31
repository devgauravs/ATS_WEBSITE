import Image from "next/image";
import { Breadcrumb, Button, Container } from "@/components/ui";

export function AboutHeroSection() {
  return (
    <section className="hero-bg border-b border-border-soft py-12 sm:py-16 lg:py-[68px] overflow-hidden">
      <Container className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-12">
        <div>
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
            className="mb-4"
          />
          <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-primary mb-3">
            <span>Who We Are</span>
            <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
          </div>
          <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.14] font-extrabold tracking-[-0.03em] text-navy">
            Best Talent, Competitive Cost, Incredible IT Service Infrastructure
          </h1>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-muted max-w-[540px]">
            Arthtech Supports is an established software development company
            with proficient and seasoned developers, designers, package
            engineers, technology consultants and online marketers who work to
            deliver the results our clients need.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button href="/contact" showArrow>
              Work With Us
            </Button>
            <Button href="/services" variant="secondary">
              Explore Services
            </Button>
          </div>
        </div>

        <div className="relative aspect-[16/10.5] rounded-[26px] overflow-hidden border-4 border-white shadow-[0_26px_56px_-22px_rgba(16,35,75,0.2)] bg-light-blue">
          <Image
            src="/images/team-collab.jpg"
            alt="Arthtech Supports team collaborating on a project"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover object-top"
          />
        </div>
      </Container>
    </section>
  );
}
