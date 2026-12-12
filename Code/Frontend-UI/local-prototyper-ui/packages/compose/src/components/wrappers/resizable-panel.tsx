"use client";

import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface PanelDef {
  defaultSize: number;
  minSize?: number;
  maxSize?: number;
}

interface ResizablePanelProps {
  panels: PanelDef[];
  direction?: "horizontal" | "vertical";
}

export function ResizablePanelWrapper({
  props,
  children,
}: ComponentRenderProps<ResizablePanelProps>) {
  const { panels = [], direction = "horizontal" } = props;

  return (
    <ResizablePanelGroup orientation={direction}>
      {panels.map((panel, index) => (
        <span key={index} className="contents">
          {index > 0 && <ResizableHandle withHandle />}
          <ResizablePanel
            defaultSize={panel.defaultSize}
            minSize={panel.minSize}
            maxSize={panel.maxSize}
          />
        </span>
      ))}
    </ResizablePanelGroup>
  );
}
