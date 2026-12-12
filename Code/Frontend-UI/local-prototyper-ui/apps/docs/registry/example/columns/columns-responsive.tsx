import { Columns } from "@/registry/ui/columns";

export default function ColumnsResponsive() {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-sm font-medium text-muted-foreground">
          Collapses at md (default)
        </p>
        <Columns count={4} gap={4} collapse="md">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="rounded-lg bg-muted p-4 text-center">
              <span className="text-sm font-semibold">{i + 1}</span>
            </div>
          ))}
        </Columns>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-muted-foreground">
          Collapses at lg
        </p>
        <Columns count={4} gap={4} collapse="lg">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="rounded-lg bg-muted p-4 text-center">
              <span className="text-sm font-semibold">{i + 1}</span>
            </div>
          ))}
        </Columns>
      </div>
    </div>
  );
}
