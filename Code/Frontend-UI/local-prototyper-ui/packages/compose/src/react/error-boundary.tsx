"use client";

import { Component, type ReactNode } from "react";

interface Props {
  elementType: string;
  elementKey: string;
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  lastValidChildren: ReactNode;
  /** Track the children identity to reset error on new children. */
  erroredChildren: ReactNode | undefined;
}

export class ElementErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    lastValidChildren: null,
    erroredChildren: undefined,
  };

  static getDerivedStateFromError(): Partial<State> {
    return { hasError: true };
  }

  static getDerivedStateFromProps(
    props: Props,
    state: State,
  ): Partial<State> | null {
    // If we're in an error state and children have changed, reset the error
    // so the new children get a chance to render.  Skip when erroredChildren
    // is still undefined — that means getDerivedStateFromError just fired and
    // componentDidCatch hasn't recorded the errored children yet.
    if (
      state.hasError &&
      state.erroredChildren !== undefined &&
      props.children !== state.erroredChildren
    ) {
      return { hasError: false, erroredChildren: undefined };
    }
    return null;
  }

  componentDidCatch(error: Error): void {
    // Track which children caused the error so we can detect when they change
    this.setState({ erroredChildren: this.props.children });

    if (process.env.NODE_ENV !== "production") {
      console.error(
        `[stream-ui] Render error in element "${this.props.elementKey}" (type: ${this.props.elementType}):`,
        error,
      );
    }
  }

  componentDidUpdate(): void {
    // Cache children when rendering successfully (no error)
    if (!this.state.hasError) {
      // Only update if children actually changed to avoid infinite loops
      if (this.props.children !== this.state.lastValidChildren) {
        this.setState({ lastValidChildren: this.props.children });
      }
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      // Fall back to last successfully rendered children
      return this.state.lastValidChildren;
    }
    return this.props.children;
  }
}
