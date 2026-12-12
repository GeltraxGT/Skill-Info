"use client";

import { Component, type ReactNode } from "react";
import { Button } from "@/registry/ui/button";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class PlaygroundErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          data-slot="playground-error"
          className="flex h-full flex-col items-center justify-center gap-4 bg-background p-8"
        >
          <div className="text-center">
            <h2 className="mb-2 text-lg font-semibold text-destructive">
              Something went wrong
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              The playground encountered an error. This is usually caused by an
              invalid spec.
            </p>
            {this.state.error && (
              <pre className="mt-3 max-w-md overflow-auto rounded-md border border-border bg-surface-secondary p-3 text-left font-mono text-xs text-muted-foreground">
                {this.state.error.message}
              </pre>
            )}
          </div>
          <Button
            variant="outline"
            onClick={() => this.setState({ hasError: false, error: null })}
          >
            Try again
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
