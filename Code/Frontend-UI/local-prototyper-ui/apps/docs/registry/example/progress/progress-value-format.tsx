import { Progress, ProgressLabel, ProgressValue } from "@/registry/ui/progress";

export default function ProgressValueFormat() {
  return (
    <Progress value={60} className="w-3/5">
      <div className="flex w-full justify-between">
        <ProgressLabel>Sending...</ProgressLabel>
        <ProgressValue />
      </div>
    </Progress>
  );
}
