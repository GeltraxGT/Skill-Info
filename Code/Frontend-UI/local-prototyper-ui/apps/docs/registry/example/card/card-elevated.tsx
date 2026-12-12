import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/registry/ui/card";

export default function CardElevated() {
  return (
    <Card variant="elevated" className="w-[350px]">
      <CardHeader>
        <CardTitle>Elevated Card</CardTitle>
        <CardDescription>
          Uses a stronger shadow for more visual prominence.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          The elevated variant is ideal for floating panels, popovers, or
          content that needs to stand out from the page.
        </p>
      </CardContent>
    </Card>
  );
}
