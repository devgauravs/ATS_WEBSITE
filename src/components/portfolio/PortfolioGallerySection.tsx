"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Reveal, Section } from "@/components/ui";
import { PORTFOLIO_FILTERS, PORTFOLIO_PROJECTS } from "@/data/portfolio-data";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setPortfolioFilter } from "@/store/slices/appSlice";
import { cn } from "@/lib/utils";

export function PortfolioGallerySection() {
  const dispatch = useAppDispatch();
  const activeFilter = useAppSelector(
    (state) => state.app.selectedPortfolioFilter
  );

  const visibleProjects =
    activeFilter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter(
          (project) => project.filterId === activeFilter
        );

  return (
    <Section className="py-12 md:py-16">
      <Container>
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = filter.id === activeFilter;

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => dispatch(setPortfolioFilter(filter.id))}
                className={cn(
                  "px-4 py-2 rounded-full text-[13px] font-semibold border transition-all cursor-pointer",
                  isActive
                    ? "bg-brand-gradient text-white border-transparent shadow-ats-btn"
                    : "bg-white text-muted border-border-soft hover:border-violet-deep/40 hover:text-primary"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 70} className="h-full">
              <Link
                href={project.href}
                className="group block h-full bg-white border border-border-soft rounded-[20px] overflow-hidden shadow-ats-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-ats-card-hover"
              >
                <div className="relative aspect-[16/10.5] overflow-hidden bg-light-blue">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {project.metric && (
                    <span className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold bg-white/95 text-primary border border-primary/15 shadow-sm">
                      {project.metric}
                    </span>
                  )}
                </div>
                <div className="p-5 flex items-center justify-between gap-3.5">
                  <div>
                    <h2 className="text-[18px] leading-[24px] font-bold text-navy">
                      {project.title}
                    </h2>
                    <span className="block text-[13px] text-muted mt-0.5">
                      {project.category}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-brand-gradient text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_-4px_rgba(124,42,232,0.45)] transition-all group-hover:brightness-95 group-hover:translate-x-1"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
