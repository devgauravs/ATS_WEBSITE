import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTone = "default" | "tint" | "muted" | "gradient";

interface SectionProps {
  children: ReactNode;
  id?: string;
  tone?: SectionTone;
  className?: string;
}

const toneClasses: Record<SectionTone, string> = {
  default: "bg-white",
  tint: "bg-light-blue",
  muted: "bg-slate-50 border-y border-border-soft",
  gradient: "why-bg",
};

export function Section({
  children,
  id,
  tone = "default",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-16 md:py-20", toneClasses[tone], className)}
    >
      {children}
    </section>
  );
}
