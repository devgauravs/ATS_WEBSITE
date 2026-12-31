import { Breadcrumb, Container } from "@/components/ui";

export function ServicesHeroSection() {
  return (
    <section className="relative hero-bg border-b border-border-soft py-14 sm:py-16 lg:py-[72px] text-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(157,57,255,0.16)_0%,rgba(0,213,253,0.1)_48%,transparent_72%)] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(0,194,243,0.12)_0%,transparent_70%)] ats-drift"
      />
      <Container className="relative z-10">
        <div className="animate-fade-up">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
            className="mb-4 flex justify-center"
          />
        </div>
        <div
          style={{ animationDelay: "60ms" }}
          className="animate-fade-up inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-primary mb-3"
        >
          <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
          <span className="ats-hero-gradient-flow">Our Services</span>
          <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
        </div>
        <h1
          style={{ animationDelay: "120ms" }}
          className="animate-fade-up text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.14] font-extrabold tracking-[-0.03em] text-navy max-w-[780px] mx-auto"
        >
          End-to-End Digital Solutions for{" "}
          <span className="ats-hero-gradient-flow">Growing Businesses</span>
        </h1>
        <p
          style={{ animationDelay: "180ms" }}
          className="animate-fade-up mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-muted max-w-[580px] mx-auto"
        >
          From idea validation and UI/UX systems to web, mobile, cloud, and
          digital marketing—one dedicated partner.
        </p>
      </Container>
    </section>
  );
}
