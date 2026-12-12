import { Row } from "@/registry/ui/row";

export default function RowDemo() {
  return (
    <Row gap={3} align="center">
      <div className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">
        Item 1
      </div>
      <div className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">
        Item 2
      </div>
      <div className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">
        Item 3
      </div>
    </Row>
  );
}
