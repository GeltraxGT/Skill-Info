"use client";

import { toast } from "@/registry/ui/toast";
import { Button } from "@/registry/ui/button";

export default function ToastVariants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() => toast("This is a default toast")}
      >
        Default
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.success("Action completed successfully")}
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error("Something went wrong")}
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.warning("Please review before continuing")}
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.info("A new update is available")}
      >
        Info
      </Button>
    </div>
  );
}
