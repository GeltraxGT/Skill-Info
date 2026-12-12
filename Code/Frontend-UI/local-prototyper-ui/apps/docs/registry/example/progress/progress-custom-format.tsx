import { Progress, ProgressLabel } from "@/registry/ui/progress";

export default function ProgressCustomFormat() {
  return (
    <Progress value={30} className="w-3/5">
      <div className="flex w-full justify-between">
        <ProgressLabel>Feeding...</ProgressLabel>
        <span className="text-sm text-muted-foreground">30 of 100 dogs</span>
      </div>
    </Progress>
  );
}
