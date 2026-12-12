import { AlertCircle } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/registry/ui/alert";

export default function AlertDestructive() {
  return (
    <Alert variant="destructive">
      <AlertCircle />
      <div>
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Your session has expired. Please log in again.
        </AlertDescription>
      </div>
    </Alert>
  );
}
