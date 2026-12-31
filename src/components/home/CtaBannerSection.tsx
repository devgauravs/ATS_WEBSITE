import { Button, Container, Reveal } from "@/components/ui";

interface CtaBannerSectionProps {
  title?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function CtaBannerSection({
  title = "Have a Project in Mind?",
  description = "Let’s turn your ideas into reality. Get in touch with us today!",
  buttonLabel = "Contact Us",
  buttonHref = "/contact",
}: CtaBannerSectionProps) {
  return (
    <section id="cta" className="pt-5 pb-16 bg-white">
      <Container>
        <Reveal direction="scale">
          <div className="group relative overflow-hidden cta-gradient rounded-[22px] px-7 sm:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-7 shadow-[0_22px_48px_-18px_rgba(124,42,232,0.44)]">
            <div
              aria-hidden="true"
              className="animate-pulse-glow pointer-events-none absolute -top-36 right-[18%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0)_70%)]"
            />
            <div className="relative z-10">
              <h2 className="text-[28px] sm:text-[32px] leading-[1.25] font-extrabold tracking-[-0.02em] text-white">
                {title}
              </h2>
              <p className="text-[16px] text-white/90 mt-1.5">{description}</p>
            </div>
            <Button
              href={buttonHref}
              variant="white"
              showArrow
              className="relative z-10 shrink-0"
            >
              {buttonLabel}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
