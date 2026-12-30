import { Card, Container } from "@/components/ui";
import { ABOUT_STATS } from "@/data/about-data";
import { cn } from "@/lib/utils";

export function AboutStatsSection() {
  return (
    <section
      aria-label="Company statistics"
      className="py-10 sm:py-12 bg-white"
    >
      <Container>
        <Card
          padding="none"
          className="grid grid-cols-2 lg:grid-cols-4 py-6 sm:py-7 px-4 text-center"
        >
          {ABOUT_STATS.map((stat, index) => (
            <div
              key={stat.id}
              className={cn(
                "px-4 py-3 sm:py-2",
                index % 2 === 1 && "border-l border-border-soft",
                index >= 2 && "border-t border-border-soft lg:border-t-0",
                index > 0 && "lg:border-l lg:border-border-soft"
              )}
            >
              <strong className="block text-[30px] sm:text-[34px] leading-[1.1] font-extrabold tracking-[-0.02em] text-primary">
                {stat.value}
              </strong>
              <span className="block text-[13px] sm:text-[13.5px] font-medium text-muted mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </Card>
      </Container>
    </section>
  );
}
