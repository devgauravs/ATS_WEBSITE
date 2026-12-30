"use client";

import { useEffect } from "react";
import { Button, Container, Section, SectionHeading } from "@/components/ui";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <Section className="min-h-[70vh] flex items-center">
      <Container className="text-center">
        <SectionHeading
          align="center"
          eyebrow="Something went wrong"
          title="Unexpected Application Error"
          description="An unexpected error occurred while rendering this page. Please try again."
        />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={reset}>Try Again</Button>
          <Button href="/" variant="secondary">
            Return Home
          </Button>
        </div>
      </Container>
    </Section>
  );
}
