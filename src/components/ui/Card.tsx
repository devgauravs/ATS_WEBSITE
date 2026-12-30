import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
}

const paddingClasses = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  interactive = false,
  padding = "md",
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        "bg-white border border-border-soft rounded-[20px] shadow-ats-card",
        interactive &&
          "transition-all duration-200 hover:-translate-y-1 hover:shadow-ats-card-hover hover:border-[#B8D4FA]",
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
