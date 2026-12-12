import { Container } from "@/registry/ui/container";

export default function ContainerNarrow() {
  return (
    <Container maxWidth="lg" padding="md">
      <article className="space-y-4">
        <h2 className="text-2xl font-bold">Article Title</h2>
        <p className="text-muted-foreground">
          A narrow, centered container is ideal for article-style content. The
          constrained width keeps line lengths comfortable for reading while the
          padding ensures breathing room on smaller screens.
        </p>
        <p className="text-muted-foreground">
          Use <code className="text-sm font-mono">maxWidth=&quot;lg&quot;</code>{" "}
          or <code className="text-sm font-mono">maxWidth=&quot;2xl&quot;</code>{" "}
          depending on your content density.
        </p>
      </article>
    </Container>
  );
}
