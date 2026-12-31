import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Reveal, Section, SectionHeading } from "@/components/ui";
import { SELECTED_WORK } from "@/data/home-data";

export function PortfolioSection() {
  return (
    <Section id="portfolio" className="py-[78px] md:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our Work"
            title="Selected Work"
            align="center"
            className="mb-10"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SELECTED_WORK.map((project, index) => (
            <Reveal key={project.id} delay={index * 100}>
              <Link
                href="/portfolio"
                className={`ats-work-card ats-work-card-${index} group block bg-white border border-border-soft rounded-[20px] overflow-hidden shadow-ats-card transition-all duration-300 hover:-translate-y-2 hover:shadow-ats-card-hover`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-light-blue">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 370px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className={`ats-work-sheen ats-work-sheen-${index}`}
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-3.5">
                  <div>
                    <h3 className="text-[18px] leading-[24px] font-bold text-navy">
                      {project.title}
                    </h3>
                    <span className="block text-[13px] text-muted mt-0.5">
                      {project.category}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`ats-work-arrow ats-work-arrow-${index} w-9 h-9 rounded-full bg-brand-gradient text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_-4px_rgba(124,42,232,0.45)] transition-all group-hover:brightness-95 group-hover:translate-x-1`}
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
