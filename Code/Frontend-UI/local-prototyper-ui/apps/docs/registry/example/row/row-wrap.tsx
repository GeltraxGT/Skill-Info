import { Row } from "@/registry/ui/row";
import { Badge } from "@/registry/ui/badge";

export default function RowWrap() {
  return (
    <Row gap={2} wrap>
      <Badge>React</Badge>
      <Badge>TypeScript</Badge>
      <Badge>Tailwind CSS</Badge>
      <Badge>Base UI</Badge>
      <Badge>Next.js</Badge>
      <Badge>Turborepo</Badge>
      <Badge>pnpm</Badge>
      <Badge>Vitest</Badge>
    </Row>
  );
}
