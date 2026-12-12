import { Button } from "@/registry/ui/button";
import { Spinner } from "@/registry/ui/spinner";

export default function SpinnerButton() {
  return (
    <Button disabled>
      <Spinner size="sm" className="text-primary-foreground" />
      Loading...
    </Button>
  );
}
