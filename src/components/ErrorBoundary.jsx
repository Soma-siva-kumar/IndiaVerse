import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Caught by ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 text-center bg-black/50 rounded-2xl border border-red-500/30">
          <h2 className="text-2xl font-bold text-amber-500 mb-4 font-cinzel tracking-widest">
            Something went wrong
          </h2>
          <p className="text-red-200 mb-6">
            The storyteller is temporarily unavailable.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-700 rounded-lg text-white font-bold shadow-lg hover:shadow-amber-500/20 transition-all"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
