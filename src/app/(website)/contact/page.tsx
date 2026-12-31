import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { CenteredPageHero } from "@/components/shared";
import { Card, Container, Reveal, Section } from "@/components/ui";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Arthtech Supports in Mohali, Punjab for web development, mobile apps, UI/UX design, and digital marketing.",
};

export default function ContactPage() {
  return (
    <>
      <CenteredPageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        eyebrow="Get in Touch"
        title="Let’s Talk About Your Project"
        description="Have a question, idea, or partnership inquiry? Our team responds within one business day."
      />

      <Section className="py-12 md:py-16">
        <Container className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-8 items-start">
          <div className="flex flex-col gap-4">
            <Reveal delay={0}>
              <Card interactive padding="md" className="group">
                <div className="w-12 h-12 rounded-[14px] bg-icon-soft text-primary flex items-center justify-center mb-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                  <Mail className="w-5 h-5" />
                </div>
                <h2 className="text-[17px] font-bold text-navy">Email Us</h2>
                <p className="text-[14.5px] text-muted mt-1 leading-relaxed">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-primary"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <br />
                  <a
                    href={`mailto:${SITE_CONFIG.hrEmail}`}
                    className="hover:text-primary"
                  >
                    {SITE_CONFIG.hrEmail}
                  </a>
                </p>
              </Card>
            </Reveal>

            <Reveal delay={80}>
              <Card interactive padding="md" className="group">
                <div className="w-12 h-12 rounded-[14px] bg-icon-soft text-primary flex items-center justify-center mb-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                  <Phone className="w-5 h-5" />
                </div>
                <h2 className="text-[17px] font-bold text-navy">Call Us</h2>
                <p className="text-[14.5px] text-muted mt-1 leading-relaxed">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="hover:text-primary"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                  <br />
                  Mon–Sat · 9:30 AM – 6:30 PM IST
                </p>
              </Card>
            </Reveal>

            <Reveal delay={160}>
              <Card interactive padding="md" className="group">
                <div className="w-12 h-12 rounded-[14px] bg-icon-soft text-primary flex items-center justify-center mb-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                  <MapPin className="w-5 h-5" />
                </div>
                <h2 className="text-[17px] font-bold text-navy">
                  Visit Our Office
                </h2>
                <p className="text-[14.5px] text-muted mt-1 leading-relaxed">
                  {SITE_CONFIG.fullAddress}
                </p>
              </Card>
            </Reveal>
          </div>

          <Reveal direction="right" delay={100}>
            <ContactForm />
          </Reveal>
        </Container>
      </Section>

      <section className="pb-16 bg-white">
        <Container>
          <Reveal direction="scale">
            <Card
              padding="lg"
              className="h-[220px] sm:h-[240px] bg-gradient-to-br from-[#F3EBFF] via-[#EEF4FF] to-[#E1FAFF] flex flex-col items-center justify-center text-center"
            >
              <div className="ats-drift w-12 h-12 rounded-[14px] bg-white text-primary flex items-center justify-center mb-3 shadow-sm">
                <MapPin className="w-5 h-5" />
              </div>
              <strong className="text-[18px] text-navy">
                {SITE_CONFIG.address}
              </strong>
              <span className="text-[13.5px] text-muted mt-1">
                Interactive map placeholder
              </span>
            </Card>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
