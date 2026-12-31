"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Megaphone,
  Palette,
  Smartphone,
} from "lucide-react";
import {
  DEFAULT_GLASS_THEME,
  SERVICE_GLASS_THEMES,
} from "@/components/home/service-themes";
import type { ServiceItem } from "@/types";
import { cn } from "@/lib/utils";

const serviceIcons: Record<string, typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  palette: Palette,
  megaphone: Megaphone,
};

interface ServiceCarouselCardProps {
  service: ServiceItem;
  offset: number;
  expanded: boolean;
  onSelect: () => void;
  onToggleExpand: () => void;
}

export function ServiceCarouselCard({
  service,
  offset,
  expanded,
  onSelect,
  onToggleExpand,
}: ServiceCarouselCardProps) {
  const Icon = serviceIcons[service.iconName] ?? Code2;
  const theme = SERVICE_GLASS_THEMES[service.id] ?? DEFAULT_GLASS_THEME;
  const isActive = offset === 0;
  const isSide = offset === -1 || offset === 1;
  const isExpanded = isActive && expanded;

  const transform = isActive
    ? "translate3d(0px, 0px, 36px) rotateY(0deg) rotateZ(0deg) scale(1)"
    : isSide
      ? `translate3d(calc(var(--glass-shift) * ${offset}), 8px, -70px) rotateY(${offset * -18}deg) rotateZ(${offset * 2.5}deg) scale(0.87)`
      : "translate3d(0px, 16px, -180px) rotateY(0deg) rotateZ(0deg) scale(0.72)";

  const cardStyle = {
    transform,
    opacity: isActive ? 1 : isSide ? 0.86 : 0,
    zIndex: isActive ? 30 : isSide ? 20 : 10,
    "--card-accent": theme.accent,
    "--card-accent-soft": theme.accentSoft,
    "--card-glow": theme.glowA,
  } as CSSProperties;

  return (
    <article
      onClick={() => {
        if (isSide) onSelect();
      }}
      style={cardStyle}
      className={cn(
        "ats-glass-card absolute w-[272px] sm:w-[300px] min-h-[300px] rounded-[24px] px-6 py-7 text-center flex flex-col items-center justify-between",
        isActive
          ? "ats-glass-card-active"
          : isSide
            ? "cursor-pointer hover:opacity-100"
            : "pointer-events-none"
      )}
    >
      <div className="w-full">
        <div
          style={{
            backgroundColor: theme.accentSoft,
            color: theme.accent,
          }}
          className={cn(
            "w-[64px] h-[64px] rounded-[20px] flex items-center justify-center mx-auto mb-4 transition-all duration-500",
            isActive && "scale-105 shadow-[0_10px_24px_-8px_var(--card-glow)]"
          )}
        >
          <Icon className="w-7 h-7" />
        </div>
        <h3 className="text-[20px] leading-[26px] font-bold text-navy mb-2">
          {service.title}
        </h3>
        <p className="text-[14px] leading-[22px] text-muted">
          {service.description}
        </p>

        <div
          className={cn(
            "grid transition-all duration-300 ease-out",
            isExpanded
              ? "grid-rows-[1fr] opacity-100 mt-4"
              : "grid-rows-[0fr] opacity-0 mt-0"
          )}
        >
          <ul className="overflow-hidden flex flex-col gap-2 text-left border-t border-border-soft pt-3.5 list-none">
            {theme.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[13px] leading-[19px] font-medium text-navy"
              >
                <CheckCircle2
                  style={{ color: theme.accent }}
                  className="w-4 h-4 shrink-0 mt-0.5"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={cn(
          "mt-5 flex items-center justify-center gap-3 flex-wrap transition-opacity duration-300",
          isActive
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <button
          type="button"
          tabIndex={isActive ? 0 : -1}
          aria-expanded={isExpanded}
          onClick={(event) => {
            event.stopPropagation();
            if (isActive) onToggleExpand();
          }}
          className="inline-flex items-center gap-1 rounded-full border border-border-soft bg-white/80 px-3.5 py-1.5 text-[12.5px] font-semibold text-navy hover:border-[var(--card-accent)] transition-colors cursor-pointer"
        >
          {isExpanded ? (
            <>
              Collapse
              <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              Expand
              <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </button>

        <Link
          href={`/services/${service.slug}`}
          tabIndex={isActive ? 0 : -1}
          onClick={(event) => {
            if (!isActive) event.preventDefault();
          }}
          style={{ color: theme.accent }}
          className="inline-flex items-center gap-1.5 text-[13px] font-bold hover:underline"
        >
          Explore Service
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
