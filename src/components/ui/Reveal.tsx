"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealDirection = "up" | "left" | "right" | "scale";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: RevealDirection;
  className?: string;
}

const hiddenTransforms: Record<RevealDirection, string> = {
  up: "translate-y-5 opacity-0",
  left: "-translate-x-5 opacity-0",
  right: "translate-x-5 opacity-0",
  scale: "scale-95 opacity-0",
};

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Reveal above-the-fold sections immediately on route mount
    // so there is no blank gap after the skeleton fades out.
    const rect = node.getBoundingClientRect();
    let rafId: number | null = null;
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      rafId = window.requestAnimationFrame(() => setIsVisible(true));
      return () => {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -16px 0px" }
    );

    observer.observe(node);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: isVisible ? `${delay}ms` : "0ms" }}
      className={cn(
        "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:transform-none",
        isVisible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : hiddenTransforms[direction],
        className
      )}
    >
      {children}
    </div>
  );
}
