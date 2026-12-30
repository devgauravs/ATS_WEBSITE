import { Button, Container, Section, SectionHeading } from "@/components/ui";

export default function NotFound() {
  return (
    <Section tone="gradient" className="min-h-[70vh] flex items-center">
      <Container className="text-center">
        <SectionHeading
          align="center"
          eyebrow="Error 404"
          title="Page Not Found"
          description="The page you are looking for does not exist or may have been moved."
        />
        <div className="mt-8 flex justify-center">
          <Button href="/" showArrow>
            Back to Home
          </Button>
        </div>
      </Container>
    </Section>
  );
}
