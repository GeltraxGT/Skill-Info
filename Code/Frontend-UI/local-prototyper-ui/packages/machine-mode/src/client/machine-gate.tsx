"use client";

import * as React from "react";
import { MachineShell } from "./machine-shell";
import { ModeToggle } from "./mode-toggle";
import { useMachineMode } from "./mode-provider";

export function MachineGate({ children }: { children: React.ReactNode }) {
  const { mode, ready } = useMachineMode();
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

  if (!ready) {
    return (
      <>
        {children}
        <ModeToggle variant="floating" />
      </>
    );
  }

  return (
    <>
      {mode === "human" ? (
        <>
          {children}
          <ModeToggle variant="floating" />
        </>
      ) : null}

      {renderMachine ? <MachineShell state={machineState} /> : null}
    </>
  );
}
