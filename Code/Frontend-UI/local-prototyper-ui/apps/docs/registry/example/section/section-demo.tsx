import { Section } from "@/registry/ui/section";

export default function SectionDemo() {
  return (
    <>
      <Section background="none" padding="lg">
        <h2 className="text-2xl font-bold">Hero Section</h2>
        <p className="text-muted-foreground">
          Default background, large padding
        </p>
      </Section>
      <Section background="surface" padding="md">
        <h2 className="text-2xl font-bold">Features</h2>
        <p className="text-muted-foreground">
          Surface background, medium padding
        </p>
      </Section>
      <Section background="muted" padding="lg">
        <h2 className="text-2xl font-bold">Call to Action</h2>
        <p className="text-muted-foreground">Muted background, large padding</p>
      </Section>
    </>
  );
}
