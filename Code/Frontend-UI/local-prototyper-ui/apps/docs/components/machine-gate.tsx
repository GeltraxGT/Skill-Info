"use client";

import * as React from "react";
import { useMode } from "@/components/mode-provider";
import { MachineShell } from "@/components/machine-shell";

export function MachineGate({ children }: { children: React.ReactNode }) {
  const { mode, ready } = useMode();
  const [renderMachine, setRenderMachine] = React.useState(mode === "machine");
  const [machineState, setMachineState] = React.useState<"visible" | "hiding">(
    mode === "machine" ? "visible" : "hiding",
  );

  React.useEffect(() => {
    if (!ready) return;

    if (mode === "machine") {
      setRenderMachine(true);
      const frameId = window.requestAnimationFrame(() =>
        setMachineState("visible"),
      );
      return () => window.cancelAnimationFrame(frameId);
    }

    if (!renderMachine) return;

    setMachineState("hiding");
    const timeoutId = window.setTimeout(() => {
      setRenderMachine(false);
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, [mode, ready, renderMachine]);

  if (!ready) return <>{children}</>;

  return (
    <>
      {mode === "human" ? children : null}
      {renderMachine ? <MachineShell state={machineState} /> : null}
    </>
  );
}
