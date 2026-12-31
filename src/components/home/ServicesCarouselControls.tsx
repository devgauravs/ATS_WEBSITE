"use client";

import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Layers,
  Maximize2,
  Megaphone,
  Minimize2,
  Palette,
  Smartphone,
} from "lucide-react";
import { CAROUSEL_SERVICES } from "@/components/home/service-themes";
import type { ServiceIconKey } from "@/data/services-data";
import { cn } from "@/lib/utils";

const iconMap: Record<ServiceIconKey, typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  palette: Palette,
  megaphone: Megaphone,
  cloud: Cloud,
  layers: Layers,
};

interface ServicesCarouselControlsProps {
  active: number;
  isDeckExpanded: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
  onToggleDeck: () => void;
}

export function ServicesCarouselControls({
  active,
  isDeckExpanded,
  onPrev,
  onNext,
  onSelect,
  onToggleDeck,
}: ServicesCarouselControlsProps) {
  const current = CAROUSEL_SERVICES[active] ?? CAROUSEL_SERVICES[0];
  const Icon = iconMap[current.icon] ?? Code2;

  return (
    <div className="relative z-40 mt-5 flex flex-col items-center gap-3">
      {/* Floating frosted-glass bottom dock pill */}
      <div className="ats-glass-bar inline-flex items-center gap-2.5 sm:gap-3.5 rounded-full px-2.5 py-2 max-w-[94vw]">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous service"
          className="ats-glass-chip w-8 h-8 shrink-0 rounded-full text-navy inline-flex items-center justify-center hover:text-primary transition-transform hover:scale-105 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          style={{
            backgroundColor: current.glowB,
            color: current.accent,
          }}
          className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center transition-colors duration-500"
        >
          <Icon className="w-5 h-5" />
        </div>

        <div className="min-w-0 max-w-[145px] sm:max-w-[185px] text-left pr-1">
          <span className="block truncate text-[13px] font-bold text-navy leading-tight">
            {current.title}
          </span>
          <span className="block truncate text-[11px] text-muted leading-tight">
            {current.subtitle}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleDeck}
          aria-expanded={isDeckExpanded}
          aria-label={isDeckExpanded ? "Collapse 3D deck" : "Expand 3D deck"}
          title={isDeckExpanded ? "Collapse 3D deck" : "Expand 3D deck"}
          className="ats-glass-chip w-8 h-8 shrink-0 rounded-full text-navy inline-flex items-center justify-center hover:text-primary transition-transform hover:scale-105 cursor-pointer"
        >
          {isDeckExpanded ? (
            <Minimize2 className="w-3.5 h-3.5" />
          ) : (
            <Maximize2 className="w-3.5 h-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next service"
          className="ats-glass-chip w-8 h-8 shrink-0 rounded-full text-navy inline-flex items-center justify-center hover:text-primary transition-transform hover:scale-105 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Minimal dot indicators */}
      <div
        role="tablist"
        aria-label="Choose a service"
        className="flex items-center gap-1.5"
      >
        {CAROUSEL_SERVICES.map((service, index) => {
          const isActive = index === active;
          return (
            <button
              key={service.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={service.title}
              onClick={() => onSelect(index)}
              style={isActive ? { backgroundColor: current.accent } : undefined}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                isActive
                  ? "w-5 opacity-100"
                  : "w-1.5 bg-navy/25 hover:bg-navy/50"
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
