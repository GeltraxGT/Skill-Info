import { Columns, Column } from "@/registry/ui/columns";

export default function ColumnsAsymmetric() {
  return (
    <Columns count={3} gap={6}>
      <Column span={2}>
        <div className="rounded-lg bg-muted p-4">
          <h3 className="font-semibold">Main Content</h3>
          <p className="text-sm text-muted-foreground">
            This column spans 2 of 3 grid columns, creating a 2:1 split that
            works well for sidebar layouts.
          </p>
        </div>
      </Column>
      <Column>
        <div className="rounded-lg bg-surface-secondary p-4">
          <h3 className="font-semibold">Sidebar</h3>
          <p className="text-sm text-muted-foreground">
            Narrow sidebar column.
          </p>
        </div>
      </Column>
    </Columns>
  );
}
