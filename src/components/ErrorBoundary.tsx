import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Intentionally silent in production UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0b0e] px-6 text-center text-[#f4f1ec]">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
            Something went wrong
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold">
            Unable to load this view
          </h1>
          <p className="mt-3 max-w-md text-sm text-[#a6abb9]">
            Please refresh the page to try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 cursor-pointer rounded-full bg-[#f97316] px-6 py-2.5 text-sm font-bold text-[#140b05] transition-colors hover:bg-[#fb923c]"
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
