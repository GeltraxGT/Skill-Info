import { Row } from "@/registry/ui/row";

export default function RowBetween() {
  return (
    <Row justify="between" align="center" className="w-full">
      <span className="text-sm font-semibold">Logo</span>
      <Row gap={4}>
        <span className="text-sm text-muted-foreground">Docs</span>
        <span className="text-sm text-muted-foreground">Pricing</span>
        <span className="text-sm text-muted-foreground">Blog</span>
      </Row>
    </Row>
  );
}
