import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-full flex flex-col bg-white text-navy">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
