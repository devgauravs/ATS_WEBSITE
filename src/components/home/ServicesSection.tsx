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
import {
  DEFAULT_GLASS_THEME,
  SERVICE_GLASS_THEMES,
} from "@/components/home/service-themes";
import { Container, Reveal, Section, SectionHeading } from "@/components/ui";
import { HOME_SERVICES } from "@/data/home-data";
import { cn } from "@/lib/utils";

const total = HOME_SERVICES.length;

function getCircularOffset(index: number, active: number) {
  let diff = (index - active + total) % total;
  if (diff > total / 2) diff -= total;
  return diff;
}

export function ServicesSection() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);

  const activeService = HOME_SERVICES[active] ?? HOME_SERVICES[0];
  const activeTheme =
    SERVICE_GLASS_THEMES[activeService.id] ?? DEFAULT_GLASS_THEME;

  const selectSlide = useCallback((index: number) => {
    setActive(index);
    setExpanded(false);
  }, []);

  const goNext = useCallback(() => {
    setActive((prev) => (prev + 1) % total);
    setExpanded(false);
  }, []);

  const goPrev = useCallback(() => {
    setActive((prev) => (prev - 1 + total) % total);
    setExpanded(false);
  }, []);

  useEffect(() => {
    if (paused || expanded) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(goNext, 4200);
    return () => window.clearInterval(timer);
  }, [paused, expanded, goNext]);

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
    "--stage-glow-a": activeTheme.glowA,
    "--stage-glow-b": activeTheme.glowB,
  } as CSSProperties;

  return (
    <Section id="services" className="py-[72px] md:py-20 overflow-hidden">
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

        <div
          style={stageVars}
          className="relative select-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at 38% 45%, ${activeTheme.glowA} 0%, ${activeTheme.glowB} 46%, transparent 74%)`,
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[min(780px,96vw)] rounded-full blur-3xl transition-all duration-700"
          />

          <div
            className={cn(
              "ats-glass-stage relative mx-auto flex items-center justify-center touch-pan-y transition-[height] duration-300",
              expanded ? "h-[430px] sm:h-[420px]" : "h-[345px] sm:h-[340px]"
            )}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            {HOME_SERVICES.map((service, index) => (
              <ServiceCarouselCard
                key={service.id}
                service={service}
                offset={getCircularOffset(index, active)}
                expanded={expanded}
                onSelect={() => selectSlide(index)}
                onToggleExpand={() => setExpanded((prev) => !prev)}
              />
            ))}
          </div>

          <ServicesCarouselControls
            active={active}
            onPrev={goPrev}
            onNext={goNext}
            onSelect={selectSlide}
          />
        </div>
      </Container>
    </Section>
  );
}
