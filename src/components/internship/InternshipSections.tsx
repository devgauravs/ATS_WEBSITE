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
    <section className="hero-bg border-b border-border-soft py-12 sm:py-16 lg:py-[68px] overflow-hidden">
      <Container className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-12">
        <div>
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Internship" }]}
            className="mb-4"
          />
          <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-primary mb-3">
            <span>Industrial Training</span>
            <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-primary to-cyan" />
          </div>
          <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.14] font-extrabold tracking-[-0.03em] text-navy">
            Launch Your Tech Career With Real-World Experience
          </h1>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-muted max-w-[540px]">
            Hands-on 6-week &amp; 6-month internship programs in Mohali guided
            by senior engineers and designers on live workflows.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button href="/contact" showArrow>
              Apply Now
            </Button>
            <Button href="#tracks" variant="secondary">
              View Tracks
            </Button>
          </div>
        </div>

        <div className="relative aspect-[16/10] rounded-[24px] overflow-hidden border-4 border-white shadow-[0_24px_52px_-22px_rgba(16,35,75,0.2)] bg-light-blue">
          <Image
            src="/images/team-collab.jpg"
            alt="Interns collaborating with mentors at Arthtech Supports"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover object-top"
          />
        </div>
      </Container>
    </section>
  );
}

export function InternshipTracksSection() {
  return (
    <Section id="tracks" className="py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Internship Tracks"
          title="Choose Your Specialization"
          align="center"
          className="mb-10"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTERNSHIP_TRACKS.map((track) => {
            const Icon = trackIcons[track.icon];
            return (
              <Card key={track.id} interactive padding="lg">
                <div className="w-[52px] h-[52px] rounded-[15px] bg-gradient-to-br from-[#E8F2FF] to-[#D9EEFF] text-primary flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-[19px] font-bold text-navy mb-2">
                  {track.title}
                </h2>
                <p className="text-[14px] leading-[1.6] text-muted">
                  {track.description}
                </p>
              </Card>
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
        <SectionHeading
          eyebrow="Program Perks"
          title="What You’ll Gain"
          align="center"
          className="mb-10"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {INTERNSHIP_PERKS.map((perk) => {
            const Icon = perkIcons[perk.icon];
            return (
              <Card
                key={perk.id}
                interactive
                padding="md"
                className="text-center"
              >
                <div className="w-[52px] h-[52px] rounded-[15px] bg-gradient-to-br from-[#E8F2FF] to-[#D9EEFF] text-primary flex items-center justify-center mx-auto mb-3.5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-[17px] font-bold text-navy">
                  {perk.title}
                </h3>
                <p className="text-[13.5px] text-muted mt-1">
                  {perk.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
