import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/registry/ui/card";

export default function CardInteractive() {
  return (
    <div className="flex gap-4">
      <Card interactive className="w-[200px]">
        <CardHeader>
          <CardTitle>Starter</CardTitle>
          <CardDescription>Free forever</CardDescription>
        </CardHeader>
      </Card>
      <Card interactive variant="elevated" className="w-[200px]">
        <CardHeader>
          <CardTitle>Pro</CardTitle>
          <CardDescription>$9/month</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
