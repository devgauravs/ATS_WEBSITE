import Image from "next/image";
import {
  Badge,
  Button,
  Card,
  Container,
  Reveal,
  Section,
} from "@/components/ui";
import type { ServiceDetail } from "@/data/service-details";

interface ServiceShowcaseSectionProps {
  service: ServiceDetail;
}

export function ServiceShowcaseSection({
  service,
}: ServiceShowcaseSectionProps) {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <Reveal direction="scale">
          <Card
            padding="none"
            className="group p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-7 lg:gap-9"
          >
            <div className="relative aspect-[16/10] rounded-[16px] overflow-hidden bg-light-blue">
              <Image
                src={service.caseImage}
                alt={`${service.name} showcase`}
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="px-2 sm:px-4 pb-2 lg:pb-0">
              <Badge variant="primary">Featured Result</Badge>
              <h2 className="text-[26px] sm:text-[28px] leading-[1.25] font-extrabold text-navy mt-3.5 mb-2.5">
                Proven Delivery Across Global Teams
              </h2>
              <p className="text-[15px] leading-[1.6] text-muted mb-6">
                Every engagement includes transparent weekly sprints, thorough
                QA, responsive support, and complete source ownership.
              </p>
              <Button href="/contact" showArrow>
                Discuss Your Project
              </Button>
            </div>
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}
