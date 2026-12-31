"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ServiceCarouselCard } from "@/components/home/ServiceCarouselCard";
import { ServicesCarouselControls } from "@/components/home/ServicesCarouselControls";
import { CAROUSEL_SERVICES } from "@/components/home/service-themes";
import { Container, Reveal, Section, SectionHeading } from "@/components/ui";

const total = CAROUSEL_SERVICES.length;

function getCircularOffset(index: number, active: number) {
  let diff = (index - active + total) % total;
  if (diff > total / 2) diff -= total;
  return diff;
}

export function ServicesSection() {
  const [active, setActive] = useState(2);
  const [isDeckExpanded, setIsDeckExpanded] = useState(true);
  const dragStartX = useRef<number | null>(null);

  const current = CAROUSEL_SERVICES[active] ?? CAROUSEL_SERVICES[0];

  const goNext = useCallback(() => setActive((prev) => (prev + 1) % total), []);
  const goPrev = useCallback(
    () => setActive((prev) => (prev - 1 + total) % total),
    []
  );

  useEffect(() => {
    const timer = window.setInterval(goNext, 5500);
    return () => window.clearInterval(timer);
  }, [active, goNext]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = event.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const stageVars = {
    "--stage-glow-a": current.glowA,
    "--stage-glow-b": current.glowB,
  } as CSSProperties;

  return (
    <Section id="services" className="py-[68px] md:py-20 overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="Get the best IT services to grow your business"
            description="Arthtech Supports is committed to developing and delivering end-to-end IT services. Our competent team of subject matter experts offers services from development to digital marketing."
            align="center"
            className="mb-8"
          />
        </Reveal>

        {/* Floating 3D glass explorer directly on section background (no dark box) */}
        <div
          style={stageVars}
          className="relative mx-auto py-2 sm:py-4 select-none"
        >
          {/* Soft ambient glow morphing behind glass cards */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at 46% 48%, ${current.glowA} 0%, ${current.glowB} 46%, transparent 74%)`,
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[min(920px,96vw)] rounded-full blur-3xl opacity-75 transition-all duration-700"
          />

          {/* 5-card fanned 3D stage (6 real ATS services cycling smoothly) */}
          <div
            className="ats-glass-stage relative mx-auto w-full h-[375px] sm:h-[395px] touch-pan-y"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            {CAROUSEL_SERVICES.map((service, index) => (
              <ServiceCarouselCard
                key={service.id}
                service={service}
                index={index}
                total={total}
                offset={getCircularOffset(index, active)}
                isDeckExpanded={isDeckExpanded}
                onSelect={() => setActive(index)}
                onToggleDeck={() => setIsDeckExpanded((prev) => !prev)}
              />
            ))}
          </div>

          <ServicesCarouselControls
            active={active}
            isDeckExpanded={isDeckExpanded}
            onPrev={goPrev}
            onNext={goNext}
            onSelect={setActive}
            onToggleDeck={() => setIsDeckExpanded((prev) => !prev)}
          />
        </div>
      </Container>
    </Section>
  );
}
