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
      className="py-16 md:py-[74px] bg-gradient-to-b from-[#F7FAFF] to-white border-t border-[#EEF4FC] overflow-hidden"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] items-center gap-10 lg:gap-11">
        <Reveal direction="left">
          <SectionHeading eyebrow="Our Process" title="Our Working Process" />
        </Reveal>

        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-[30px] left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#C7DCFA] via-[#94C0F8] to-[#7AD6EA]"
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
                  <div className="w-[60px] h-[60px] rounded-full bg-gradient-to-br from-[#1769E8] to-[#1D82F4] text-white border-4 border-white flex items-center justify-center mx-auto mb-3.5 shadow-[0_10px_22px_-6px_rgba(23,105,232,0.45)] transition-transform duration-200 group-hover:scale-110">
                    <Icon className="w-6 h-6" />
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
