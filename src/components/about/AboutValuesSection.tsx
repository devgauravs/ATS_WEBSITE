import {
  Card,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import { CORE_VALUES } from "@/data/about-data";

export function AboutValuesSection() {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Core Values"
            title="What Guides Every Project"
            align="center"
            className="mb-10"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {CORE_VALUES.map((value, index) => (
            <Reveal key={value.id} delay={index * 90} className="h-full">
              <Card
                interactive
                padding="md"
                className="group h-full text-center"
              >
                <div className="w-[52px] h-[52px] rounded-[15px] bg-icon-soft text-primary font-extrabold text-[17px] flex items-center justify-center mx-auto mb-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                  {value.number}
                </div>
                <h3 className="text-[17px] font-bold text-navy">
                  {value.title}
                </h3>
                <p className="text-[13.5px] leading-[21px] text-muted mt-1.5">
                  {value.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
