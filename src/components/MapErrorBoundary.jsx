import React from 'react';
import { MapPin } from 'lucide-react';

class MapErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Map Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full w-full bg-orange-50/80 p-8 text-center rounded-xl border border-orange-200">
          <MapPin size={48} className="text-orange-400 mb-4" />
          <h2 className="text-xl font-bold text-orange-900 mb-2">
            Map is currently unavailable.
          </h2>
          <p className="text-orange-700">
            Please try again later.
          </p>
          <button 
            onClick={() => this.setState({ hasError: false })}
            className="mt-6 px-4 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors"
          >
            Retry Map
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default MapErrorBoundary;
