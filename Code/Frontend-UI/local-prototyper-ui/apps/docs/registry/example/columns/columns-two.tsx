import { Columns } from "@/registry/ui/columns";

export default function ColumnsTwo() {
  return (
    <Columns count={2} gap={6}>
      <div className="rounded-lg bg-muted p-4">
        <h3 className="font-semibold">Left Column</h3>
        <p className="text-sm text-muted-foreground">
          A simple two-column layout that stacks on smaller screens.
        </p>
      </div>
      <div className="rounded-lg bg-muted p-4">
        <h3 className="font-semibold">Right Column</h3>
        <p className="text-sm text-muted-foreground">
          Content in the second column sits side by side above the breakpoint.
        </p>
      </div>
    </Columns>
  );
}
