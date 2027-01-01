"use client";

import { useEffect, useRef, useState } from "react";
import {
  SOCIAL_MENU_ITEMS,
  SocialBrandIcon,
} from "@/components/shared/social-menu-items";
import { cn } from "@/lib/utils";

export function SocialIconPills({ onSelect }: { onSelect?: () => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {SOCIAL_MENU_ITEMS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noreferrer" : undefined}
          onClick={onSelect}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5",
            item.className
          )}
        >
          <SocialBrandIcon id={item.id} />
          <span>{item.label}</span>
        </a>
      ))}
    </div>
  );
}

export function SocialIconMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn("relative", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="ats-social-trigger ats-btn-fx ats-btn-shine ats-btn-glow h-9 xl:h-10 px-3 xl:px-4 shrink-0 rounded-full bg-[#13054E] hover:bg-[#1E0970] text-white text-[12.5px] xl:text-[13.5px] font-semibold whitespace-nowrap inline-flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(19,5,78,0.42)] cursor-pointer"
      >
        <span className="xl:hidden">Social</span>
        <span className="hidden xl:inline">Social Icon</span>
      </button>

      <div
        role="menu"
        aria-label="Social links"
        className={cn(
          "absolute top-full right-0 pt-2.5 flex flex-col items-end gap-2 max-w-[calc(100vw-24px)] z-50 transition-all duration-150",
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-1.5 pointer-events-none"
        )}
      >
        {SOCIAL_MENU_ITEMS.map((item, index) => (
          <a
            key={item.id}
            role="menuitem"
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            onClick={() => setOpen(false)}
            style={{
              transitionDelay: open ? `${index * 45}ms` : "0ms",
            }}
            className={cn(
              "inline-flex items-center justify-center gap-2.5 min-w-[154px] px-4 py-2 rounded-full text-[13px] font-semibold text-white whitespace-nowrap shadow-[0_8px_18px_-6px_rgba(19,24,39,0.35)] transition-all duration-200 hover:-translate-x-1 hover:scale-[1.03]",
              open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-3",
              item.className
            )}
          >
            <SocialBrandIcon id={item.id} />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
