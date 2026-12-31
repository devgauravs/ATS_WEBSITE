import { CountUpValue } from "@/components/shared";
import { Card, Container, Reveal } from "@/components/ui";
import { ABOUT_STATS } from "@/data/about-data";
import { cn } from "@/lib/utils";

export function AboutStatsSection() {
  return (
    <section
      aria-label="Company statistics"
      className="py-10 sm:py-12 bg-white"
    >
      <Container>
        <Reveal direction="up" delay={80}>
          <Card
            padding="none"
            className="grid grid-cols-2 lg:grid-cols-4 py-6 sm:py-7 px-4 text-center"
          >
            {ABOUT_STATS.map((stat, index) => (
              <div
                key={stat.id}
                className={cn(
                  "group px-4 py-3 sm:py-2 transition-transform duration-200 hover:-translate-y-0.5",
                  index % 2 === 1 && "border-l border-border-soft",
                  index >= 2 && "border-t border-border-soft lg:border-t-0",
                  index > 0 && "lg:border-l lg:border-border-soft"
                )}
              >
                <strong className="block text-[30px] sm:text-[34px] leading-[1.1] font-extrabold tracking-[-0.02em] text-primary transition-transform duration-200 group-hover:scale-105">
                  <CountUpValue
                    value={stat.value}
                    durationMs={stat.value.startsWith("10") ? 1100 : 1500}
                  />
                </strong>
                <span className="block text-[13px] sm:text-[13.5px] font-medium text-muted mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}
