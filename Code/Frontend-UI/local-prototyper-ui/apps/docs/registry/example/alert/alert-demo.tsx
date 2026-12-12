import { Info } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/registry/ui/alert";

export default function AlertDemo() {
  return (
    <Alert>
      <Info />
      <div>
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>
          You can add components to your app using the CLI.
        </AlertDescription>
      </div>
    </Alert>
  );
}
