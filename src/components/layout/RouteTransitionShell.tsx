"use client";

import type { ReactNode } from "react";
import { useNavigation } from "@/components/layout/NavigationProvider";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { cn } from "@/lib/utils";

export function RouteTransitionShell({ children }: { children: ReactNode }) {
  const { phase, variant } = useNavigation();
  const isSkeleton = phase === "skeleton";
  const isRevealing = phase === "revealing";

  return (
    <div className="relative min-h-[70vh]">
      <div
        aria-hidden={isSkeleton || undefined}
        className={cn(
          isSkeleton && "opacity-0 invisible pointer-events-none select-none",
          isRevealing && "ats-page-reveal"
        )}
      >
        {children}
      </div>

      {phase !== "idle" && (
        <div
          aria-live="polite"
          aria-busy={isSkeleton}
          className={cn(
            "ats-skeleton-overlay fixed inset-x-0 top-[82px] bottom-0 z-40 overflow-y-auto transition-opacity duration-200 ease-out motion-reduce:transition-none",
            isRevealing ? "opacity-0 pointer-events-none" : "opacity-100"
          )}
        >
          <PageSkeleton variant={variant} />
        </div>
      )}
    </div>
  );
}
