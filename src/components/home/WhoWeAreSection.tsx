import { CheckCircle2 } from "lucide-react";
import { Button, Container, Reveal, SectionHeading } from "@/components/ui";
import { WhoWeAreVisual } from "@/components/home/WhoWeAreVisual";

const whoWeArePoints = [
  "Bringing new IT solutions to the market.",
  "Aiming to be listed among the best 100 IT companies.",
] as const;

export function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      className="py-16 md:py-20 bg-gradient-to-b from-white to-[#F9F8FF] overflow-hidden"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] items-center gap-12 lg:gap-16">
        <Reveal direction="left" className="max-w-[500px]">
          <SectionHeading
            eyebrow="Who We Are"
            title="Best Talent, Competitive Cost, Incredible IT Service Infrastructure"
            description="Arthtech Supports is a leading IT services company, offering IT solutions for various industries. We are a group of seasoned professionals and innovative thinkers who drive for you. From website design to web development and digital marketing, we are a one-stop destination."
          />
          <ul className="mt-5 flex flex-col gap-2.5 list-none">
            {whoWeArePoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-[14.5px] leading-[22px] font-medium text-navy"
              >
                <CheckCircle2 className="w-[18px] h-[18px] text-primary shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Button href="/about" size="sm" showArrow className="mt-6">
            Learn More
          </Button>
        </Reveal>

        <Reveal direction="scale" delay={120} className="relative">
          <div
            aria-hidden="true"
            className="animate-pulse-glow absolute -inset-4 left-7 rounded-[36px] bg-[radial-gradient(circle_at_30%_30%,rgba(0,213,253,0.18),rgba(157,57,255,0.14)_58%,rgba(244,242,255,0)_100%)]"
          />
          <WhoWeAreVisual />
        </Reveal>
      </Container>
    </section>
  );
}
