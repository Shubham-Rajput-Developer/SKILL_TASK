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
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            backgroundColor: 'var(--primary-bg)',
            color: 'var(--primary-text)',
            padding: '20px',
            fontFamily: 'inherit',
          }}
        >
          <h1 style={{ fontSize: '28px', marginBottom: '16px' }}>Oops! Something went wrong</h1>
          <p style={{ fontSize: '14px', color: 'var(--secondary-text)', marginBottom: '20px' }}>
            We encountered an unexpected error. Please refresh the page.
          </p>
          {process.env.NODE_ENV === 'development' && (
            <details style={{ marginTop: '20px', fontSize: '12px', color: 'var(--secondary-text)' }}>
              <summary style={{ cursor: 'pointer', marginBottom: '8px' }}>Error Details</summary>
              <pre style={{ overflow: 'auto', padding: '10px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px' }}>
                {this.state.error?.toString()}
              </pre>
            </details>
          )}
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              backgroundColor: 'var(--accent-color)',
              color: '#000',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px',
            }}
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
