import { CheckCircle2, Globe, Mail, MapPin, Phone } from "lucide-react";
import {
  Card,
  Container,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/ui";
import { PROOF_OF_WORK_PROJECTS } from "@/data/services-extra-data";
import { SITE_CONFIG } from "@/lib/site-config";

export function ServicesProofSection() {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Proof of Work"
            title="Technology Used, Client by Client"
            align="center"
            className="mb-10"
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
          {PROOF_OF_WORK_PROJECTS.map((item, index) => (
            <Reveal key={item.id} delay={index * 45}>
              <Card
                interactive
                padding="md"
                className="flex items-start gap-3.5 h-full"
              >
                <div className="w-9 h-9 rounded-[11px] bg-icon-soft text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-navy">
                    {item.project}
                  </h3>
                  <p className="text-[13.5px] leading-[20px] text-muted mt-1">
                    {item.stack}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-10">
          <Card
            padding="lg"
            className="bg-gradient-to-br from-[#FAF8FF] via-white to-[#EEF7FF]"
          >
            <h3 className="text-[18px] font-bold text-navy mb-4">
              Arthtech Supports Pvt Ltd
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px] text-muted">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span>
                  Plot No. D-160, Ground Floor, Phase-8, Industrial Area, Sector
                  73, Sahibzada Ajit Singh Nagar (Mohali), Punjab 160071, India
                </span>
              </p>
              <div className="flex flex-col gap-2">
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="hover:text-primary"
                    >
                      {SITE_CONFIG.email}
                    </a>
                    {" / "}
                    <a
                      href={`mailto:${SITE_CONFIG.hrEmail}`}
                      className="hover:text-primary"
                    >
                      {SITE_CONFIG.hrEmail}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="hover:text-primary"
                  >
                    +91 7082962689
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-primary shrink-0" />
                  <a
                    href={SITE_CONFIG.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary"
                  >
                    arthtechsupports.com
                  </a>
                </p>
              </div>
            </div>
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}
