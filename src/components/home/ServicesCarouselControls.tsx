"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  DEFAULT_GLASS_THEME,
  SERVICE_GLASS_THEMES,
} from "@/components/home/service-themes";
import { HOME_SERVICES } from "@/data/home-data";
import { cn } from "@/lib/utils";

interface ServicesCarouselControlsProps {
  active: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}

export function ServicesCarouselControls({
  active,
  onPrev,
  onNext,
  onSelect,
}: ServicesCarouselControlsProps) {
  const currentService = HOME_SERVICES[active] ?? HOME_SERVICES[0];
  const currentTheme =
    SERVICE_GLASS_THEMES[currentService.id] ?? DEFAULT_GLASS_THEME;

  return (
    <div className="relative z-40 mt-4 flex justify-center">
      <div className="ats-glass-control inline-flex items-center gap-3 rounded-full px-3 py-2">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous service"
          style={{ backgroundColor: currentTheme.accent }}
          className="w-8 h-8 rounded-full text-white inline-flex items-center justify-center transition-all duration-500 hover:scale-105 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          role="tablist"
          aria-label="Choose a service theme"
          className="flex items-center gap-2 px-1"
        >
          {HOME_SERVICES.map((service, index) => {
            const theme =
              SERVICE_GLASS_THEMES[service.id] ?? DEFAULT_GLASS_THEME;
            const isActive = index === active;

            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={service.title}
                onClick={() => onSelect(index)}
                style={{ backgroundColor: theme.accent }}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-500 cursor-pointer",
                  isActive
                    ? "w-7 opacity-100 shadow-[0_0_12px_var(--stage-glow-a)]"
                    : "w-2.5 opacity-40 hover:opacity-80"
                )}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next service"
          style={{ backgroundColor: currentTheme.accent }}
          className="w-8 h-8 rounded-full text-white inline-flex items-center justify-center transition-all duration-500 hover:scale-105 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
