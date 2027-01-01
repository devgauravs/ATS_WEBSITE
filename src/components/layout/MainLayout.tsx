import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { NavigationProvider } from "@/components/layout/NavigationProvider";
import { RouteTransitionShell } from "@/components/layout/RouteTransitionShell";
import { ScrollToTopButton } from "@/components/shared";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <NavigationProvider>
      <div className="min-h-full flex flex-col bg-[var(--ats-surface)] text-navy">
        <Header />
        <main className="flex-1">
          <RouteTransitionShell>{children}</RouteTransitionShell>
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </NavigationProvider>
  );
}
