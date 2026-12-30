"use client";

import Image from "next/image";
import { Card, Container, Reveal, SectionHeading } from "@/components/ui";
import { TESTIMONIAL_SLIDES } from "@/data/testimonials-data";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setActiveTestimonialSlide } from "@/store/slices/appSlice";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const dispatch = useAppDispatch();
  const activeSlide = useAppSelector(
    (state) => state.app.activeTestimonialSlide
  );
  const items = TESTIMONIAL_SLIDES[activeSlide] ?? TESTIMONIAL_SLIDES[0];

  return (
    <section
      id="testimonials"
      className="py-16 md:py-[74px] bg-gradient-to-b from-white to-[#F4F8FF] overflow-hidden"
    >
      <Container className="grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] items-center gap-10 lg:gap-11">
        <Reveal direction="left">
          <SectionHeading eyebrow="Testimonials" title="What Our Clients Say" />
        </Reveal>

        <Reveal direction="up" delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {items.map((item, idx) => (
              <div
                key={`${activeSlide}-${item.id}`}
                style={{ animationDelay: `${idx * 80}ms` }}
                className="animate-slide-in"
              >
                <Card
                  padding="md"
                  className="flex items-start gap-4 min-h-[142px] h-full rounded-[20px]"
                >
                  <div className="relative w-[58px] h-[58px] rounded-full overflow-hidden shrink-0 border-[2.5px] border-[#DCEAFF] bg-gradient-to-br from-primary to-cyan flex items-center justify-center text-white font-extrabold text-[19px]">
                    {item.avatar ? (
                      <Image
                        src={item.avatar}
                        alt={item.name}
                        fill
                        sizes="58px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <span>{item.initials}</span>
                    )}
                  </div>
                  <div>
                    <blockquote className="text-[14.5px] leading-[22px] text-slate-700 font-medium">
                      {item.quote}
                    </blockquote>
                    <p className="text-[13px] text-muted mt-2.5 font-semibold">
                      — <strong className="text-navy">{item.name}</strong>,{" "}
                      {item.role}
                    </p>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          <div
            role="tablist"
            aria-label="Testimonials pagination"
            className="flex items-center justify-center gap-2 mt-5"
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
                      ? "w-6 bg-primary"
                      : "w-2 bg-[#CBD9EE] hover:bg-primary/50"
                  )}
                />
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
