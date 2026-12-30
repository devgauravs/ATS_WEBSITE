import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "primary" | "cyan" | "neutral";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: "bg-primary-soft text-primary border border-primary/15",
  cyan: "bg-[#ECFEFF] text-[#0E7490] border border-cyan/25",
  neutral: "bg-slate-100 text-slate-700 border border-slate-200",
};

export function Badge({
  children,
  variant = "primary",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
