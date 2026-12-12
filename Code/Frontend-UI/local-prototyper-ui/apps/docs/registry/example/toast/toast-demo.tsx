"use client";

import { toast } from "@/registry/ui/toast";
import { Button } from "@/registry/ui/button";

export default function ToastDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast("Event has been created", {
          description: "Sunday, December 03, 2024 at 9:00 AM",
        })
      }
    >
      Show Toast
    </Button>
  );
}
