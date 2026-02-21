"use client";

import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div
          className="mx-auto max-w-md rounded-lg border border-neutral-800 bg-neutral-900/50 p-8 text-center"
          role="alert"
        >
          <h2 className="text-lg font-medium text-neutral-100">
            Something went wrong
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Please refresh the page and try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-md border border-neutral-700 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800"
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
