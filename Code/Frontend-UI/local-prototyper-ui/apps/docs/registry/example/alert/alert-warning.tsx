import { AlertTriangle } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/registry/ui/alert";

export default function AlertWarning() {
  return (
    <Alert variant="warning">
      <AlertTriangle />
      <div>
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>
          Your account is approaching its usage limit.
        </AlertDescription>
      </div>
    </Alert>
  );
}
