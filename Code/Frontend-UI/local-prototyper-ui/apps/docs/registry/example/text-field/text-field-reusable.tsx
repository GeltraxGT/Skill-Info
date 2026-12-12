import { ProtoTextField } from "@/registry/ui/text-field";

export default function TextfieldReusable() {
  return (
    <div className="flex flex-col gap-4">
      <ProtoTextField label="Name" description="Enter your name" />
      <ProtoTextField textArea label="Review" description="Leave a review" />
    </div>
  );
}
