import { CheckCircle2 } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/registry/ui/alert";

export default function AlertSuccess() {
  return (
    <Alert variant="success">
      <CheckCircle2 />
      <div>
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>
          Your changes have been saved successfully.
        </AlertDescription>
      </div>
    </Alert>
  );
}
