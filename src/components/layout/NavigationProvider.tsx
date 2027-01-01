"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import { resolveInternalClick } from "@/components/layout/navigation-utils";
import {
  getSkeletonVariant,
  type SkeletonVariant,
} from "@/components/layout/PageSkeleton";

export type TransitionPhase = "idle" | "skeleton" | "revealing";
type NavigationSource = "click" | "popstate";

interface NavigationContextValue {
  pathname: string | null;
  displayPathname: string | null;
  phase: TransitionPhase;
  variant: SkeletonVariant;
  startNavigation: (
    nextPath: string,
    source?: NavigationSource,
    hasHash?: boolean
  ) => void;
}

const NavigationContext = createContext<NavigationContextValue>({
  pathname: null,
  displayPathname: null,
  phase: "idle",
  variant: "inner",
  startNavigation: () => {},
});

const SAFETY_TIMEOUT_MS = 8000;
const REVEAL_DURATION_MS = 260;

function NavigationState({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [variant, setVariant] = useState<SkeletonVariant>("inner");

  const currentPathRef = useRef<string | null>(pathname);
  const pendingPathRef = useRef<string | null>(null);
  const navSourceRef = useRef<NavigationSource>("click");
  const navHasHashRef = useRef(false);
  const navIdRef = useRef(0);
  const safetyTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const finishTransition = useCallback(() => {
    const shouldScrollTop =
      navSourceRef.current === "click" && !navHasHashRef.current;

    pendingPathRef.current = null;
    if (shouldScrollTop) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    setPendingPath(null);
    setPhase("revealing");
    revealTimerRef.current = window.setTimeout(() => {
      setPhase("idle");
    }, REVEAL_DURATION_MS);
  }, []);

  const startNavigation = useCallback(
    (nextPath: string, source: NavigationSource = "click", hasHash = false) => {
      const current = currentPathRef.current;
      if (!nextPath || nextPath === current) return;
      if (pendingPathRef.current === nextPath) return;

      clearTimers();
      const activeId = ++navIdRef.current;
      pendingPathRef.current = nextPath;
      navSourceRef.current = source;
      navHasHashRef.current = hasHash;

      // Flush synchronously so the opaque skeleton paints on frame 0
      flushSync(() => {
        setPendingPath(nextPath);
        setVariant(getSkeletonVariant(nextPath));
        setPhase("skeleton");
      });

      safetyTimerRef.current = window.setTimeout(() => {
        if (navIdRef.current !== activeId) return;
        finishTransition();
      }, SAFETY_TIMEOUT_MS);
    },
    [clearTimers, finishTransition]
  );

  // Reveal only when Next.js commits the exact destination route
  useEffect(() => {
    currentPathRef.current = pathname;
    if (!pendingPathRef.current || pathname !== pendingPathRef.current) return;

    const activeId = navIdRef.current;
    clearTimers();
    rafRef.current = window.requestAnimationFrame(() => {
      if (navIdRef.current !== activeId) return;
      finishTransition();
    });
  }, [pathname, clearTimers, finishTransition]);

  // Capture internal clicks and browser Back/Forward once (no [pathname] churn)
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const parsed = resolveInternalClick(event);
      if (parsed) startNavigation(parsed.pathname, "click", parsed.hasHash);
    };

    const handlePopState = () => {
      startNavigation(window.location.pathname, "popstate", false);
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
      clearTimers();
    };
  }, [startNavigation, clearTimers]);

  const value: NavigationContextValue = {
    pathname,
    displayPathname: pendingPath ?? pathname,
    phase,
    variant,
    startNavigation,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<>{children}</>}>
      <NavigationState>{children}</NavigationState>
    </Suspense>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}
