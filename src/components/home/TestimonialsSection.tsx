"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Card, Container, Reveal, SectionHeading } from "@/components/ui";
import { TESTIMONIAL_SLIDES } from "@/data/testimonials-data";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setActiveTestimonialSlide } from "@/store/slices/appSlice";
import { cn } from "@/lib/utils";

const totalSlides = TESTIMONIAL_SLIDES.length;

export function TestimonialsSection() {
  const dispatch = useAppDispatch();
  const activeSlide = useAppSelector(
    (state) => state.app.activeTestimonialSlide
  );
  const items = TESTIMONIAL_SLIDES[activeSlide] ?? TESTIMONIAL_SLIDES[0];

  const goNext = useCallback(() => {
    dispatch(setActiveTestimonialSlide((activeSlide + 1) % totalSlides));
  }, [activeSlide, dispatch]);

  const goPrev = useCallback(() => {
    dispatch(
      setActiveTestimonialSlide((activeSlide - 1 + totalSlides) % totalSlides)
    );
  }, [activeSlide, dispatch]);

  useEffect(() => {
    const timer = window.setInterval(goNext, 5000);
    return () => window.clearInterval(timer);
  }, [goNext]);

  return (
    <section
      id="testimonials"
      className="relative py-16 md:py-[78px] bg-gradient-to-b from-white to-[#F6F4FF] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(157,57,255,0.12)_0%,transparent_70%)] blur-2xl animate-pulse-glow"
      />
      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] items-center gap-10 lg:gap-11">
        <Reveal direction="left">
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Clients Say"
            description="Trusted by startups and growing teams across industries for reliable delivery and lasting impact."
          />
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border-soft bg-white/85 px-3.5 py-1.5 text-[12.5px] font-semibold text-navy shadow-sm">
            <span className="flex items-center gap-0.5 text-[#F59E0B]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </span>
            <span>5.0 Client Rating</span>
          </div>
        </Reveal>

        <Reveal direction="up" delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {items.map((item, idx) => (
              <div
                key={`${activeSlide}-${item.id}`}
                style={{ animationDelay: `${idx * 90}ms` }}
                className={cn(
                  "animate-slide-in h-full",
                  idx === 0 ? "ats-drift" : "ats-drift-alt"
                )}
              >
                <Card
                  interactive
                  padding="none"
                  className="group relative overflow-hidden h-full p-6 rounded-[24px] flex flex-col justify-between gap-5"
                >
                  {/* Top gradient accent bar */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-brand-gradient"
                  />
                  {/* Soft ambient glow corner */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(157,57,255,0.16)_0%,rgba(0,194,243,0.1)_55%,transparent_75%)] transition-transform duration-500 group-hover:scale-125"
                  />
                  {/* Decorative quote watermark */}
                  <Quote
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 right-5 w-10 h-10 text-primary/12 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                  />

                  <div className="relative z-10">
                    <div
                      aria-label="5 out of 5 stars"
                      className="flex items-center gap-1 text-[#F59E0B] mb-3.5"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-current transition-transform duration-200 group-hover:scale-110"
                        />
                      ))}
                    </div>
                    <blockquote className="text-[14.5px] leading-[23px] text-slate-700 font-medium">
                      {item.quote}
                    </blockquote>
                  </div>

                  <div className="relative z-10 flex items-center gap-3.5 pt-4 border-t border-border-soft">
                    <div className="p-[2.5px] rounded-full bg-brand-gradient shadow-[0_6px_16px_-4px_rgba(124,42,232,0.45)] shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden bg-brand-gradient flex items-center justify-center text-white font-extrabold text-[16px] border-2 border-white">
                        {item.avatar ? (
                          <Image
                            src={item.avatar}
                            alt={item.name}
                            fill
                            sizes="48px"
                            className="object-cover object-top"
                          />
                        ) : (
                          <span>{item.initials}</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <strong className="block text-[15px] leading-tight font-bold text-navy">
                        {item.name}
                      </strong>
                      <span className="block text-[12.5px] font-medium text-muted mt-0.5">
                        {item.role}
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonials"
              className="ats-btn-fx w-8 h-8 rounded-full border border-border-soft bg-white text-navy hover:border-violet-deep/50 hover:text-primary inline-flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              role="tablist"
              aria-label="Testimonials pagination"
              className="flex items-center gap-2"
            >
              {TESTIMONIAL_SLIDES.map((_, index) => {
                const isActive = index === activeSlide;

                return (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${index + 1}`}
                    onClick={() => dispatch(setActiveTestimonialSlide(index))}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300 cursor-pointer",
                      isActive
                        ? "w-7 bg-brand-gradient shadow-[0_0_10px_rgba(124,42,232,0.4)]"
                        : "w-2 bg-[#D4D7F5] hover:bg-violet/50"
                    )}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonials"
              className="ats-btn-fx w-8 h-8 rounded-full border border-border-soft bg-white text-navy hover:border-violet-deep/50 hover:text-primary inline-flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
