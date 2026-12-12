"use client";

import { toast } from "@/registry/ui/toast";
import { Button } from "@/registry/ui/button";

export default function ToastPromise() {
  function handleClick() {
    const promise = new Promise<{ name: string }>((resolve) =>
      setTimeout(() => resolve({ name: "Prototyper UI" }), 2000),
    );

    toast.promise(promise, {
      loading: { title: "Loading..." },
      success: (data) => ({ title: `${data.name} has been added` }),
      error: { title: "Something went wrong" },
    });
  }

  return (
    <Button variant="outline" onClick={handleClick}>
      Show Promise Toast
    </Button>
  );
}
