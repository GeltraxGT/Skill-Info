"use client";

import { toast } from "@/registry/ui/toast";
import { Button } from "@/registry/ui/button";

export default function ToastAction() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast("File deleted", {
          description: "The file has been moved to trash.",
          action: {
            label: "Undo",
            onClick: () => toast.success("File restored"),
          },
        })
      }
    >
      Show Toast with Action
    </Button>
  );
}
