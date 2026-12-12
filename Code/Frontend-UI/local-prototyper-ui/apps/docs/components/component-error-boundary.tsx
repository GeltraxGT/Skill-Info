"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

interface ComponentErrorBoundaryProps {
  children: React.ReactNode;
  className?: string;
}

export class ComponentErrorBoundary extends React.Component<
  ComponentErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ComponentErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          className={cn(
            "flex flex-col items-center gap-3 rounded-md border border-destructive/30 bg-destructive/5 p-6 text-center",
            this.props.className,
          )}
        >
          <p className="text-sm font-medium text-destructive">
            This example failed to render
          </p>
          {this.state.error?.message && (
            <pre className="max-w-full overflow-auto rounded bg-muted px-3 py-2 text-xs text-muted-foreground">
              <code>{this.state.error.message}</code>
            </pre>
          )}
          <button
            type="button"
            onClick={this.handleRetry}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
