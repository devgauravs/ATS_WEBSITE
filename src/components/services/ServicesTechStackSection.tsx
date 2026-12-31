import {
  Badge,
  Card,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import { TECH_STACK_CATEGORIES } from "@/data/services-extra-data";
import { cn } from "@/lib/utils";

export function ServicesTechStackSection() {
  const variants = ["primary", "cyan", "neutral"] as const;

  return (
    <Section tone="gradient" className="border-y border-border-soft">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Technology Stack"
            title="Our Technology Stack"
            description="These are the languages, frameworks and tools our teams use to build dependable products that are ready for what comes next."
            align="center"
            className="mb-10"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {TECH_STACK_CATEGORIES.map((category, index) => {
            const isLast = index === TECH_STACK_CATEGORIES.length - 1;

            return (
              <Reveal
                key={category.id}
                delay={index * 60}
                className={cn(
                  "h-full",
                  isLast && "md:col-span-2 lg:col-span-3"
                )}
              >
                <Card interactive padding="md" className="h-full">
                  <h3 className="text-[17px] font-bold text-navy mb-3.5">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((tech, techIndex) => (
                      <Badge
                        key={tech}
                        variant={variants[(index + techIndex) % 3]}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
