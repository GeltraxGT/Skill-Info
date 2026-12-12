import { Button } from "@/registry/ui/button";

export default function ButtonPress() {
  return <Button onClick={() => alert("You pressed me")}>Button</Button>;
}
