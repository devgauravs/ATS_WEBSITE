import Image from "next/image";
import { Button, Container } from "@/components/ui";

export function HeroSection() {
  return (
    <section id="hero" className="relative hero-bg overflow-hidden pt-14 pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 -right-28 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(157,57,255,0.16)_0%,rgba(0,213,253,0.1)_46%,rgba(255,255,255,0)_72%)] animate-pulse-glow"
      />
      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.04fr_0.96fr] items-center gap-11">
        <div>
          <h1 className="animate-fade-up text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.15] font-extrabold tracking-[-0.03em] text-navy max-w-[560px]">
            Build Digital Products That Move Your Business Forward
          </h1>
          <p
            style={{ animationDelay: "100ms" }}
            className="animate-fade-up mt-5 text-[16.5px] sm:text-[17px] leading-[28px] text-muted max-w-[470px]"
          >
            We specialize in Web Development, Mobile Apps, UI/UX Design and
            Digital Marketing to help you grow in the digital world.
          </p>
          <div
            style={{ animationDelay: "200ms" }}
            className="animate-fade-up mt-7 flex flex-wrap items-center gap-3.5"
          >
            <Button href="/quote" showArrow>
              Start a Project
            </Button>
            <Button href="/services" variant="secondary">
              Explore Services
            </Button>
          </div>
        </div>

        <div style={{ animationDelay: "160ms" }} className="animate-fade-scale">
          <div className="animate-float relative aspect-[16/9.8] overflow-hidden rounded-[28px] bg-[#F4F2FF] border border-white/95 shadow-[0_28px_60px_-24px_rgba(124,42,232,0.24)]">
            <Image
              src="/images/Animated Tech App Dashboard Loop.gif"
              alt="Animated illustration showing modern web laptop, mobile app, cloud, and analytics interfaces"
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
