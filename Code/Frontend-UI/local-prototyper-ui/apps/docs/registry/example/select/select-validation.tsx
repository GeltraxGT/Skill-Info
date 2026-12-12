"use client";

import { useState } from "react";

import { Button } from "@/registry/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";

export default function SelectValidation() {
  const [value, setValue] = useState<string | null>(null);
  const [error, setError] = useState<string>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value) {
      setError("Please select an animal");
    } else {
      setError(undefined);
      alert(`Selected: ${value}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Select
          value={value}
          onValueChange={(v) => {
            setValue(v);
            setError(undefined);
          }}
        >
          <SelectTrigger className="w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="aardvark">Aardvark</SelectItem>
            <SelectItem value="cat">Cat</SelectItem>
            <SelectItem value="dog">Dog</SelectItem>
            <SelectItem value="kangaroo">Kangaroo</SelectItem>
            <SelectItem value="panda">Panda</SelectItem>
            <SelectItem value="snake">Snake</SelectItem>
          </SelectContent>
        </Select>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
      <Button className="w-fit" type="submit">
        Submit
      </Button>
    </form>
  );
}
