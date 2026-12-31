import { Breadcrumb, Container } from "@/components/ui";

export function PortfolioHeroSection() {
  return (
    <section className="hero-bg border-b border-border-soft py-14 sm:py-16 lg:py-[70px] text-center">
      <Container>
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
          className="mb-4 flex justify-center"
        />
        <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-primary mb-3">
          <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
          <span>Our Work</span>
          <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
        </div>
        <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.14] font-extrabold tracking-[-0.03em] text-navy max-w-[760px] mx-auto">
          Selected Projects &amp; Case Studies
        </h1>
        <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-muted max-w-[580px] mx-auto">
          Explore web platforms, mobile apps, and UI/UX systems built for
          ambitious teams worldwide.
        </p>
      </Container>
    </section>
  );
}
