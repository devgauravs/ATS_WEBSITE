"use client";

import { useRef, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "ats-theme";
const SHRINK_CLASS = "ats-theme-shrinking";
const listeners = new Set<() => void>();

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithTransition = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike;
};

function subscribe(callback: () => void) {
  listeners.add(callback);
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => {
    listeners.delete(callback);
    observer.disconnect();
  };
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

function applyTheme(nextDark: boolean) {
  document.documentElement.classList.toggle("dark", nextDark);
  try {
    localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
  listeners.forEach((listener) => listener());
}

export function ThemeToggle({ className }: { className?: string }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isDark = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    const doc = document as DocumentWithTransition;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!doc.startViewTransition || prefersReduced) {
      applyTheme(nextDark);
      return;
    }

    const rect = buttonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth;
    const y = rect ? rect.top + rect.height / 2 : 0;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const isShrinkingToLight = !nextDark;
    document.documentElement.classList.toggle(SHRINK_CLASS, isShrinkingToLight);

    const transition = doc.startViewTransition(() => {
      applyTheme(nextDark);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: isShrinkingToLight
              ? [
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                  `circle(0px at ${x}px ${y}px)`,
                ]
              : [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
          },
          {
            duration: 650,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
            pseudoElement: isShrinkingToLight
              ? "::view-transition-old(root)"
              : "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        document.documentElement.classList.remove(SHRINK_CLASS);
      });

    transition.finished
      .catch(() => {
        // Ignore aborted view transitions on rapid double-clicks
      })
      .finally(() => {
        document.documentElement.classList.remove(SHRINK_CLASS);
      });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "ats-theme-toggle relative shrink-0 inline-flex items-center w-[62px] h-[32px] p-[3px] rounded-full cursor-pointer overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
        isDark
          ? "border-[#334155] bg-[linear-gradient(135deg,#0b1220_0%,#162238_55%,#233554_100%)] shadow-[inset_0_2px_6px_rgba(2,6,23,0.65),0_4px_14px_-4px_rgba(15,23,42,0.55)]"
          : "border-[#b8d4f4] bg-[linear-gradient(135deg,#66aef7_0%,#96ccff_58%,#d4ebff_100%)] shadow-[inset_0_2px_5px_rgba(37,99,235,0.22),0_4px_12px_-4px_rgba(59,130,246,0.32)]",
        className
      )}
    >
      {/* Light mode clouds */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 flex items-end transition-all duration-500",
          isDark ? "opacity-0 translate-y-2" : "opacity-95 translate-y-0"
        )}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-white/95" />
        <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-white" />
        <span className="-ml-1.5 h-2 w-2 rounded-full bg-white/90" />
      </span>

      {/* Dark mode stars */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-2 top-0 bottom-0 flex flex-col justify-center transition-all duration-500",
          isDark ? "opacity-100 scale-100" : "opacity-0 scale-50"
        )}
      >
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-white/95" />
          <span className="h-0.5 w-0.5 rounded-full bg-sky-200/80" />
        </span>
        <span className="mt-1 ml-2 h-1 w-1 rounded-full bg-sky-100/90" />
        <span className="-mt-0.5 ml-0.5 h-0.5 w-0.5 rounded-full bg-white/75" />
      </span>

      {/* Sliding knob with Sun / Moon */}
      <span
        className={cn(
          "relative z-10 inline-flex h-[24px] w-[24px] items-center justify-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isDark
            ? "translate-x-[30px] bg-gradient-to-br from-[#f8fafc] to-[#cbd5e1] text-[#1e293b] shadow-[0_0_10px_rgba(148,197,255,0.65),0_2px_6px_rgba(2,6,23,0.45)]"
            : "translate-x-0 bg-gradient-to-br from-[#fffdf4] to-[#fde68a] text-[#d97706] shadow-[0_2px_8px_rgba(217,119,6,0.32)]"
        )}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5 fill-current" />
        ) : (
          <Sun className="w-3.5 h-3.5" />
        )}
      </span>
    </button>
  );
}
