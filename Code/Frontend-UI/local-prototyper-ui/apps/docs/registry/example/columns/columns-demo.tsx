import { Columns } from "@/registry/ui/columns";

export default function ColumnsDemo() {
  return (
    <Columns count={3} gap={4}>
      <div className="rounded-lg bg-muted p-4">
        <h3 className="font-semibold">Column 1</h3>
        <p className="text-sm text-muted-foreground">First column content</p>
      </div>
      <div className="rounded-lg bg-muted p-4">
        <h3 className="font-semibold">Column 2</h3>
        <p className="text-sm text-muted-foreground">Second column content</p>
      </div>
      <div className="rounded-lg bg-muted p-4">
        <h3 className="font-semibold">Column 3</h3>
        <p className="text-sm text-muted-foreground">Third column content</p>
      </div>
    </Columns>
  );
}
