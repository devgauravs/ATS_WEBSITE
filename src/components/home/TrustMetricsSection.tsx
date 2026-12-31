import { Globe, Rocket, ShieldCheck, Users } from "lucide-react";
import { CountUpValue } from "@/components/shared";
import { Container, Reveal } from "@/components/ui";
import { TRUST_METRICS, type TrustMetric } from "@/data/home-data";
import { cn } from "@/lib/utils";

const iconMap: Record<TrustMetric["icon"], typeof Users> = {
  users: Users,
  rocket: Rocket,
  globe: Globe,
  shield: ShieldCheck,
};

export function TrustMetricsSection() {
  return (
    <section
      aria-label="Company highlights"
      className="relative z-20 -mt-12 pb-8"
    >
      <Container>
        <Reveal direction="up" delay={120}>
          <div className="bg-white/98 border border-border-soft rounded-[20px] shadow-ats-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 py-6 px-4">
            {TRUST_METRICS.map((metric, index) => {
              const Icon = iconMap[metric.icon];

              return (
                <div
                  key={metric.id}
                  className={cn(
                    "group flex items-center justify-center sm:justify-start lg:justify-center gap-3.5 px-5 py-2.5",
                    index > 0 &&
                      "lg:border-l lg:border-border-soft border-t sm:border-t-0 border-border-soft/70"
                  )}
                >
                  <div className="w-12 h-12 rounded-[14px] bg-icon-soft text-primary flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <strong
                      className={cn(
                        "block text-navy tracking-[-0.02em]",
                        metric.label
                          ? "text-[26px] leading-[1.1] font-extrabold"
                          : "text-[16.5px] leading-[1.3] font-bold"
                      )}
                    >
                      <CountUpValue
                        value={metric.value}
                        durationMs={metric.value.startsWith("10") ? 1100 : 1500}
                      />
                    </strong>
                    {metric.label && (
                      <span className="block text-[13.5px] font-medium text-muted mt-0.5">
                        {metric.label}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
