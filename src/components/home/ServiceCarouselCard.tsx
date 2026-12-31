"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cloud,
  Code2,
  Layers,
  Maximize2,
  Megaphone,
  Minimize2,
  Palette,
  Smartphone,
} from "lucide-react";
import {
  getExplorerCardMotion,
  type ExplorerServiceItem,
} from "@/components/home/service-themes";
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

interface ServiceCarouselCardProps {
  service: ExplorerServiceItem;
  index: number;
  total: number;
  offset: number;
  isDeckExpanded: boolean;
  onSelect: () => void;
  onToggleDeck: () => void;
}

export function ServiceCarouselCard({
  service,
  index,
  total,
  offset,
  isDeckExpanded,
  onSelect,
  onToggleDeck,
}: ServiceCarouselCardProps) {
  const Icon = iconMap[service.icon] ?? Code2;
  const isActive = offset === 0;
  const isSide = Math.abs(offset) === 1 || Math.abs(offset) === 2;
  const motion = getExplorerCardMotion(offset, isDeckExpanded);

  const cardStyle = {
    ...motion,
    "--card-glow": service.glowA,
    "--card-accent": service.accent,
    "--card-accent-soft": service.glowB,
  } as CSSProperties;

  return (
    <article
      onClick={() => {
        if (isDeckExpanded && isSide) onSelect();
      }}
      style={cardStyle}
      className={cn(
        "ats-glass-card w-[min(276px,80vw)] sm:w-[292px] h-[356px] sm:h-[378px] rounded-[24px] overflow-hidden select-none flex flex-col justify-between p-5",
        isActive
          ? "ats-glass-card-active"
          : isDeckExpanded && isSide
            ? "cursor-pointer hover:opacity-100"
            : "pointer-events-none"
      )}
    >
      {/* Subtle colored ambient glow inside each glass card */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 28% 18%, ${service.glowA} 0%, ${service.glowB} 42%, transparent 74%)`,
        }}
        className="pointer-events-none absolute -top-10 -left-10 h-48 w-48 rounded-full opacity-55 blur-2xl"
      />

      {/* Top row: centered Collapse/Expand pill on active card */}
      <div className="relative z-20 flex items-center justify-center min-h-[28px]">
        <button
          type="button"
          tabIndex={isActive ? 0 : -1}
          aria-expanded={isDeckExpanded}
          onClick={(event) => {
            event.stopPropagation();
            onToggleDeck();
          }}
          className={cn(
            "ats-glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11.5px] font-semibold text-navy hover:text-primary transition-all cursor-pointer",
            isActive
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          )}
        >
          {isDeckExpanded ? (
            <>
              <Minimize2 className="w-3 h-3" />
              <span>Collapse</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3 h-3" />
              <span>Expand</span>
            </>
          )}
        </button>

        {isActive && (
          <span className="absolute right-0 text-[11px] font-semibold text-muted">
            {index + 1} / {total}
          </span>
        )}
      </div>

      {/* Centered service icon */}
      <div className="relative z-20 flex flex-col items-center justify-center flex-1 text-center py-2">
        <div
          style={{
            backgroundColor: service.glowB,
            color: service.accent,
          }}
          className={cn(
            "rounded-[22px] flex items-center justify-center mb-4 transition-transform duration-500",
            isActive
              ? "w-[74px] h-[74px] scale-105 shadow-[0_14px_28px_-10px_var(--card-glow)]"
              : "w-[62px] h-[62px]"
          )}
        >
          <Icon className={isActive ? "w-8 h-8" : "w-7 h-7"} />
        </div>

        <h3
          className={cn(
            "font-extrabold text-navy tracking-[-0.02em] leading-tight",
            isActive ? "text-[21px]" : "text-[17px]"
          )}
        >
          {service.title}
        </h3>

        {isActive ? (
          <p className="mt-2.5 text-[13.5px] leading-[1.55] font-medium text-slate-600 line-clamp-3">
            {service.description}
          </p>
        ) : (
          <p className="mt-1 text-[12px] font-semibold text-slate-600">
            {service.subtitle}
          </p>
        )}
      </div>

      {/* Bottom meta + link (active card only) */}
      <div
        className={cn(
          "relative z-20 flex items-center justify-between gap-2 pt-3 border-t border-border-soft transition-opacity duration-300",
          isActive
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <span className="truncate text-[11px] font-medium text-muted">
          {service.meta}
        </span>
        <Link
          href={`/services/${service.slug}`}
          tabIndex={isActive ? 0 : -1}
          style={{ color: service.accent }}
          className="shrink-0 inline-flex items-center gap-1 text-[12px] font-bold hover:underline"
        >
          Explore
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </article>
  );
}
