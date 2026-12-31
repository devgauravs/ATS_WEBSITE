import { HeroTechVisual } from "@/components/home/HeroTechVisual";
import { Button, Container } from "@/components/ui";

const heroLeadWords = ["Build", "Digital", "Products"];
const heroAccentWords = ["That", "Move", "Your", "Business", "Forward"];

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
            {heroLeadWords.map((word, index) => (
              <span
                key={word}
                style={{ animationDelay: `${index * 160}ms` }}
                className="ats-hero-word mr-[0.26em]"
              >
                {word}
              </span>
            ))}
            <span className="block sm:inline">
              {heroAccentWords.map((word, index) => (
                <span
                  key={word}
                  style={{
                    animationDelay: `${(index + heroLeadWords.length) * 160}ms`,
                  }}
                  className="ats-hero-word ats-hero-gradient-flow mr-[0.26em]"
                >
                  {word}
                </span>
              ))}
            </span>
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
          <div className="animate-float">
            <HeroTechVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
