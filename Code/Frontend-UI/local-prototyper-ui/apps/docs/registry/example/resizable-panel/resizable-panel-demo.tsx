import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/registry/ui/resizable-panel";

export default function ResizablePanelDemo() {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-[200px] max-w-md rounded-lg border border-border"
    >
      <ResizablePanel defaultSize="50%" minSize="20%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold text-sm text-muted-foreground">
            Panel A
          </span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="50%" minSize="20%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold text-sm text-muted-foreground">
            Panel B
          </span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
