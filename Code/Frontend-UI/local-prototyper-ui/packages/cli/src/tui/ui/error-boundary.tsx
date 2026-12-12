import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    process.stderr.write(
      `[ErrorBoundary] ${error.message}\n${info.componentStack ?? ""}\n`,
    );
  }

  retry = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      return (
        <box flexDirection="column" padding={2} gap={1}>
          <text content="Something went wrong" />
          <text content={this.state.error.message} />
          <text content="" />
          <text content="Press r to retry  |  Press q to quit" />
        </box>
      );
    }

    return this.props.children;
  }
}
