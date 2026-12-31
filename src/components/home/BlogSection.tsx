import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import {
  Button,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import { LATEST_ARTICLES } from "@/data/home-data";

export function BlogSection() {
  return (
    <Section id="blog" className="py-[72px] md:py-16 overflow-hidden">
      <Container className="grid grid-cols-1 lg:grid-cols-[0.62fr_1.38fr] items-center gap-10">
        <Reveal direction="left">
          <SectionHeading
            eyebrow="Latest Insights"
            title="Our Latest Articles"
          />
          <Button
            href="/blog"
            variant="secondary"
            size="sm"
            showArrow
            className="mt-6"
          >
            View All Articles
          </Button>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {LATEST_ARTICLES.map((post, index) => (
            <Reveal key={post.id} delay={index * 90} className="h-full">
              <article
                className={`ats-work-card ats-work-card-${index} group relative h-full bg-white border border-border-soft rounded-[18px] overflow-hidden shadow-ats-card flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-ats-card-hover`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-light-blue">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 260px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className={`ats-work-sheen ats-work-sheen-${index}`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-brand-gradient scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-[14.5px] leading-[20px] font-bold text-navy mb-3 flex-1 transition-colors group-hover:text-primary">
                    {post.title}
                  </h3>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-muted border-t border-border-soft pt-2.5">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <Link
                      href="/blog"
                      className={`ats-work-arrow ats-work-arrow-${index} inline-flex items-center gap-1 text-primary font-semibold whitespace-nowrap hover:underline`}
                    >
                      Read More
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
