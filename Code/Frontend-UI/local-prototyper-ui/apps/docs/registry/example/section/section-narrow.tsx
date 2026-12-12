import { Section } from "@/registry/ui/section";

export default function SectionNarrow() {
  return (
    <Section background="surface" padding="lg" maxWidth="2xl">
      <h2 className="text-2xl font-bold">Focused Content</h2>
      <p className="text-muted-foreground">
        A narrower max-width keeps text readable for long-form content like
        articles and blog posts.
      </p>
    </Section>
  );
}
