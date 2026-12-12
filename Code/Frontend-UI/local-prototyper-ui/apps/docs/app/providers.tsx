"use client";

import { RootProvider } from "fumadocs-ui/provider/next";
import { ToastProvider } from "@/registry/ui/toast";
import { MachineGate } from "@/components/machine-gate";
import { ModeProvider } from "@/components/mode-provider";
import { Suspense, type ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <RootProvider>
      <Suspense fallback={<ToastProvider>{children}</ToastProvider>}>
        <ModeProvider>
          <MachineGate>
            <ToastProvider>{children}</ToastProvider>
          </MachineGate>
        </ModeProvider>
      </Suspense>
    </RootProvider>
  );
}
