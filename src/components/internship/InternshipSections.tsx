import Image from "next/image";
import {
  CheckCircle2,
  Cloud,
  Code2,
  Megaphone,
  Palette,
  Smartphone,
  Star,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  Breadcrumb,
  Button,
  Card,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import {
  INTERNSHIP_PERKS,
  INTERNSHIP_TRACKS,
  type InternshipPerk,
  type InternshipTrack,
} from "@/data/internship-data";

const trackIcons: Record<InternshipTrack["icon"], typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  palette: Palette,
  megaphone: Megaphone,
  cloud: Cloud,
  check: CheckCircle2,
};

const perkIcons: Record<InternshipPerk["icon"], typeof Star> = {
  star: Star,
  target: Target,
  check: CheckCircle2,
  trending: TrendingUp,
};

export function InternshipHeroSection() {
  return (
    <section className="relative hero-bg border-b border-border-soft py-12 sm:py-16 lg:py-[68px] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(157,57,255,0.16)_0%,rgba(0,213,253,0.1)_48%,transparent_72%)] animate-pulse-glow"
      />
      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-12">
        <div>
          <div className="animate-fade-up">
            <Breadcrumb
              items={[{ label: "Home", href: "/" }, { label: "Internship" }]}
              className="mb-4"
            />
          </div>
          <div
            style={{ animationDelay: "60ms" }}
            className="animate-fade-up inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-primary mb-3"
          >
            <span className="ats-hero-gradient-flow">Industrial Training</span>
            <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
          </div>
          <h1
            style={{ animationDelay: "120ms" }}
            className="animate-fade-up text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.14] font-extrabold tracking-[-0.03em] text-navy"
          >
            Launch Your Tech Career With{" "}
            <span className="ats-hero-gradient-flow">
              Real-World Experience
            </span>
          </h1>
          <p
            style={{ animationDelay: "180ms" }}
            className="animate-fade-up mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-muted max-w-[540px]"
          >
            Hands-on 6-week &amp; 6-month internship programs in Mohali guided
            by senior engineers and designers on live workflows.
          </p>
          <div
            style={{ animationDelay: "240ms" }}
            className="animate-fade-up mt-7 flex flex-wrap items-center gap-3.5"
          >
            <Button href="/contact" showArrow>
              Apply Now
            </Button>
            <Button href="#tracks" variant="secondary">
              View Tracks
            </Button>
          </div>
        </div>

        <div
          style={{ animationDelay: "140ms" }}
          className="animate-fade-scale relative"
        >
          <div
            aria-hidden="true"
            className="animate-pulse-glow pointer-events-none absolute -inset-4 rounded-[34px] bg-[radial-gradient(circle_at_30%_30%,rgba(0,213,253,0.18),rgba(157,57,255,0.14)_58%,transparent_100%)]"
          />
          <div className="animate-float relative aspect-[16/10] rounded-[24px] overflow-hidden border-4 border-white shadow-[0_24px_52px_-22px_rgba(16,35,75,0.2)] bg-light-blue">
            <Image
              src="/images/team-collab.jpg"
              alt="Interns collaborating with mentors at Arthtech Supports"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover object-top"
            />
          </div>
          <div className="ats-drift-alt hidden sm:inline-flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-md border border-border-soft px-4 py-2 text-[12.5px] font-bold text-navy shadow-ats-card absolute -bottom-4 left-6 z-20">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            <span>6-Week &amp; 6-Month · Live Projects</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function InternshipTracksSection() {
  return (
    <Section id="tracks" className="py-16 md:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Internship Tracks"
            title="Choose Your Specialization"
            align="center"
            className="mb-10"
          />
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTERNSHIP_TRACKS.map((track, index) => {
            const Icon = trackIcons[track.icon];
            return (
              <Reveal key={track.id} delay={index * 70} className="h-full">
                <Card interactive padding="lg" className="group h-full">
                  <div className="w-[52px] h-[52px] rounded-[15px] bg-icon-soft text-primary flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-[19px] font-bold text-navy mb-2">
                    {track.title}
                  </h2>
                  <p className="text-[14px] leading-[1.6] text-muted">
                    {track.description}
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export function InternshipPerksSection() {
  return (
    <Section tone="gradient" className="border-y border-border-soft">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Program Perks"
            title="What You’ll Gain"
            align="center"
            className="mb-10"
          />
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {INTERNSHIP_PERKS.map((perk, index) => {
            const Icon = perkIcons[perk.icon];
            return (
              <Reveal key={perk.id} delay={index * 80} className="h-full">
                <Card
                  interactive
                  padding="md"
                  className="group h-full text-center"
                >
                  <div className="w-[52px] h-[52px] rounded-[15px] bg-icon-soft text-primary flex items-center justify-center mx-auto mb-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-[17px] font-bold text-navy">
                    {perk.title}
                  </h3>
                  <p className="text-[13.5px] text-muted mt-1">
                    {perk.description}
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
