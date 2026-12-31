import type { ReactNode } from "react";
import { Breadcrumb, Container, type BreadcrumbItem } from "@/components/ui";

interface CenteredPageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function CenteredPageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  children,
}: CenteredPageHeroProps) {
  return (
    <section className="hero-bg border-b border-border-soft py-14 sm:py-16 lg:py-[70px] text-center">
      <Container>
        <Breadcrumb items={breadcrumbs} className="mb-4 flex justify-center" />
        <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-primary mb-3">
          <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
          <span>{eyebrow}</span>
          <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
        </div>
        <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.14] font-extrabold tracking-[-0.03em] text-navy max-w-[780px] mx-auto">
          {title}
        </h1>
        <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-muted max-w-[580px] mx-auto">
          {description}
        </p>
        {children && <div className="mt-7">{children}</div>}
      </Container>
    </section>
  );
}
