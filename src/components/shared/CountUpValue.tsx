"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpValueProps {
  value: string;
  durationMs?: number;
  className?: string;
}

export function CountUpValue({
  value,
  durationMs = 1400,
  className,
}: CountUpValueProps) {
  const match = /^(\d+)(\+?)$/.exec(value.trim());
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";

  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<number>(target === null ? 0 : 1);

  useEffect(() => {
    if (target === null) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const frame = window.requestAnimationFrame(() => setDisplay(target));
      return () => window.cancelAnimationFrame(frame);
    }

    let rafId = 0;
    let started = false;

    const runCount = () => {
      if (started) return;
      started = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const nextVal = Math.max(1, Math.round(1 + (target - 1) * eased));
        setDisplay(nextVal);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      runCount();
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runCount();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  if (target === null) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span
      ref={ref}
      className={className ? `tabular-nums ${className}` : "tabular-nums"}
    >
      {display}
      {suffix}
    </span>
  );
}
