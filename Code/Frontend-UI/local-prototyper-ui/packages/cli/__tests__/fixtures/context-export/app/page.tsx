import { Button } from "@/components/proto/button";
import { Card, CardHeader, CardTitle } from "@/components/proto/card";

export default function Home() {
  return (
    <main>
      <Card>
        <CardHeader>
          <CardTitle>Hello</CardTitle>
        </CardHeader>
      </Card>
      <Button>Click me</Button>
    </main>
  );
}
