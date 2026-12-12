"use client";

import React from "react";

import { Progress, ProgressLabel, ProgressValue } from "@/registry/ui/progress";

export default function ProgressDemo() {
  const [progress, setProgress] = React.useState(13);

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(80), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Progress value={progress} className="w-3/5">
      <div className="flex w-full justify-between">
        <ProgressLabel>Loading...</ProgressLabel>
        <ProgressValue />
      </div>
    </Progress>
  );
}
