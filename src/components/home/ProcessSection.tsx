import { CheckCircle2, Code2, PenLine, Search } from "lucide-react";
import { Container, Reveal, SectionHeading } from "@/components/ui";
import { PROCESS_STEPS, type ProcessStep } from "@/data/home-data";

const stepIcons: Record<ProcessStep["icon"], typeof Search> = {
  search: Search,
  pen: PenLine,
  code: Code2,
  check: CheckCircle2,
};

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-16 md:py-[74px] bg-gradient-to-b from-[#FAF8FF] to-white border-t border-border-soft overflow-hidden"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] items-center gap-10 lg:gap-11">
        <Reveal direction="left">
          <SectionHeading eyebrow="Our Process" title="Our Working Process" />
        </Reveal>

        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {/* Base track line */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-[29px] left-[12%] right-[12%] h-[3px] rounded-full bg-border-soft"
          />
          {/* Animated gradient fill beam from Discover → Deliver */}
          <div
            aria-hidden="true"
            className="ats-process-fill hidden sm:block absolute top-[29px] left-[12%] right-[12%] h-[3px] rounded-full bg-gradient-to-r from-[#7C2AE8] via-[#165BF1] to-[#00C2F3] shadow-[0_0_12px_rgba(22,91,241,0.45)]"
          />
          {PROCESS_STEPS.map((step, index) => {
            const Icon = stepIcons[step.icon];

            return (
              <Reveal
                key={step.id}
                delay={index * 90}
                className="relative z-10"
              >
                <div className="group">
                  <div className="relative w-[60px] h-[60px] rounded-full bg-white border-2 border-border-soft ring-4 ring-white flex items-center justify-center mx-auto mb-3.5 shadow-[0_10px_22px_-10px_rgba(124,42,232,0.28)] overflow-hidden transition-transform duration-200 group-hover:scale-110">
                    <span
                      aria-hidden="true"
                      className={`ats-step-fill-${index} absolute inset-0 rounded-full bg-brand-gradient shadow-[0_10px_22px_-6px_rgba(124,42,232,0.5)]`}
                    />
                    <Icon
                      className={`ats-step-icon-${index} relative z-10 w-6 h-6 text-primary`}
                    />
                  </div>
                  <h4 className="text-[16px] font-bold text-navy">
                    {step.title}
                  </h4>
                  <p className="text-[13px] leading-[19px] text-muted mt-0.5">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
