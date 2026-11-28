import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section className="flex-grow flex items-center justify-center text-center">
      <Container>
        <h1 className="font-heading text-5xl md:text-6xl text-charcoal mb-4">404</h1>
        <h2 className="text-2xl font-medium mb-6">Page Not Found</h2>
        <p className="text-charcoal/80 mb-8 max-w-md mx-auto">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Button href="/">Return to Home</Button>
      </Container>
    </Section>
  );
}
