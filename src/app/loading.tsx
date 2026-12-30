import { Container, Loader } from "@/components/ui";

export default function Loading() {
  return (
    <Container className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
      <Loader size="lg" label="Loading page content" />
      <span className="text-[14px] text-muted font-medium">Loading...</span>
    </Container>
  );
}
