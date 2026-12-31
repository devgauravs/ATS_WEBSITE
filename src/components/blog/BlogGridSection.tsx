"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge, Card, Container, Reveal, Section } from "@/components/ui";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/data/blog-data";
import { cn } from "@/lib/utils";

export function BlogGridSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const featured = BLOG_ARTICLES.find((article) => article.featured);
  const filtered =
    activeCategory === "all"
      ? BLOG_ARTICLES.filter((article) => !article.featured)
      : BLOG_ARTICLES.filter((article) => article.filterId === activeCategory);

  return (
    <Section className="py-12 md:py-16">
      <Container>
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
        >
          {BLOG_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-[13px] font-semibold border transition-all cursor-pointer",
                  isActive
                    ? "bg-brand-gradient text-white border-transparent shadow-ats-btn"
                    : "bg-white text-muted border-border-soft hover:border-violet-deep/40 hover:text-primary"
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {activeCategory === "all" && featured && (
          <Card
            padding="none"
            className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-8 mb-8"
          >
            <div className="relative aspect-[16/10] rounded-[16px] overflow-hidden bg-light-blue">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
            </div>
            <div className="px-2 sm:px-3 pb-2 lg:pb-0">
              <Badge variant="primary">Featured · {featured.category}</Badge>
              <h2 className="text-[24px] sm:text-[30px] leading-[1.2] font-extrabold text-navy mt-3 mb-2.5">
                {featured.title}
              </h2>
              <p className="text-[15px] leading-[1.6] text-muted mb-4">
                {featured.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-[13px]">
                <span className="text-muted">
                  {featured.date} · {featured.readTime}
                </span>
                <Link
                  href="/contact"
                  className="font-bold text-primary hover:underline"
                >
                  Read Article →
                </Link>
              </div>
            </div>
          </Card>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post, index) => (
            <Reveal key={post.id} delay={index * 70} className="h-full">
              <article className="group h-full bg-white border border-border-soft rounded-[20px] overflow-hidden shadow-ats-card flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-ats-card-hover">
                <div className="relative aspect-[16/10] overflow-hidden bg-light-blue">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <Badge
                    variant="cyan"
                    className="self-start text-[11px] mb-2.5"
                  >
                    {post.category}
                  </Badge>
                  <h3 className="text-[17px] leading-[1.38] font-bold text-navy mb-3 flex-1">
                    {post.title}
                  </h3>
                  <div className="flex items-center justify-between text-[12px] text-muted border-t border-border-soft pt-2.5">
                    <span>{post.date}</span>
                    <Link
                      href="/contact"
                      className="font-bold text-primary hover:underline"
                    >
                      Read More →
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
