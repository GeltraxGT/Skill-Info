import { Section } from "@/registry/ui/section";

export default function SectionPrimary() {
  return (
    <Section background="primary" padding="xl">
      <h2 className="text-2xl font-bold">Get Started Today</h2>
      <p className="text-primary-foreground/80">
        Primary background section for high-impact call-to-action areas.
      </p>
    </Section>
  );
}
