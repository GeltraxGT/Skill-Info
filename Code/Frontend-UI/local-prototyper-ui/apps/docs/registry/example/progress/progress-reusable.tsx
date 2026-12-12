import { Progress, ProgressLabel, ProgressValue } from "@/registry/ui/progress";

export default function ProgressReusable() {
  return (
    <Progress value={80} className="w-3/5">
      <div className="flex w-full justify-between">
        <ProgressLabel>Loading...</ProgressLabel>
        <ProgressValue />
      </div>
    </Progress>
  );
}
