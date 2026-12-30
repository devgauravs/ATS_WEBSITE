import { Card, Container, Section, SectionHeading } from "@/components/ui";
import { CORE_VALUES } from "@/data/about-data";

export function AboutValuesSection() {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Core Values"
          title="What Guides Every Project"
          align="center"
          className="mb-10"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {CORE_VALUES.map((value) => (
            <Card
              key={value.id}
              interactive
              padding="md"
              className="text-center"
            >
              <div className="w-[52px] h-[52px] rounded-[15px] bg-gradient-to-br from-[#E8F2FF] to-[#D9EEFF] text-primary font-extrabold text-[17px] flex items-center justify-center mx-auto mb-3.5">
                {value.number}
              </div>
              <h3 className="text-[17px] font-bold text-navy">{value.title}</h3>
              <p className="text-[13.5px] leading-[21px] text-muted mt-1.5">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
