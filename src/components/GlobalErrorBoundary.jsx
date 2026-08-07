import React from 'react';

class GlobalErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service
    console.error("GlobalErrorBoundary caught an error:", error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          backgroundColor: '#fef3c7', // amber-50
          color: '#78350f', // amber-900
          fontFamily: 'sans-serif',
          padding: '20px',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#b45309' }}>
            Something went wrong.
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            The application encountered an unexpected error.
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            style={{
              padding: '10px 24px',
              backgroundColor: '#d97706',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Try Again
          </button>
          {process.env.NODE_ENV === 'development' && (
            <details style={{ marginTop: '2rem', whiteSpace: 'pre-wrap', textAlign: 'left', background: '#fffbeb', padding: '15px', borderRadius: '8px', border: '1px solid #fcd34d', maxWidth: '800px', overflowX: 'auto' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Error Details (Dev Only)</summary>
              <br />
              {this.state.error && this.state.error.toString()}
              <br />
              {this.state.errorInfo && this.state.errorInfo.componentStack}
            </details>
          )}
        </div>
      );
    }

    return this.props.children; 
  }
}

export default GlobalErrorBoundary;
