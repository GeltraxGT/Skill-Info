import { Container } from "@/registry/ui/container";

export default function ContainerDemo() {
  return (
    <div className="space-y-4">
      <Container maxWidth="5xl" className="rounded-lg bg-muted p-4">
        <p className="text-sm text-muted-foreground">
          Default container (max-w-5xl)
        </p>
      </Container>
      <Container maxWidth="4xl" className="rounded-lg bg-muted p-4">
        <p className="text-sm text-muted-foreground">
          Narrower container (max-w-4xl)
        </p>
      </Container>
      <Container maxWidth="2xl" className="rounded-lg bg-muted p-4">
        <p className="text-sm text-muted-foreground">
          Narrow container (max-w-2xl)
        </p>
      </Container>
    </div>
  );
}
