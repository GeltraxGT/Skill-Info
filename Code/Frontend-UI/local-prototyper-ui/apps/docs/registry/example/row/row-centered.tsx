import { Row } from "@/registry/ui/row";
import { Button } from "@/registry/ui/button";

export default function RowCentered() {
  return (
    <Row justify="center" gap={3}>
      <Button variant="outline" size="sm">
        Cancel
      </Button>
      <Button size="sm">Save Changes</Button>
    </Row>
  );
}
