import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            maxWidth: 640,
            margin: '64px auto',
            padding: 28,
            fontFamily: 'system-ui, sans-serif',
            lineHeight: 1.6,
            color: '#1C1917',
            border: '1px solid #D6CEBE',
            background: '#F4F0E8',
          }}
        >
          <h1 style={{ margin: '0 0 8px', fontSize: 22, color: '#14532D' }}>
            বৃক্ষনিধন · BrikhoNidon
          </h1>
          <p style={{ margin: '0 0 12px' }}>
            Something went wrong while displaying the page. Please reload the browser.
          </p>
          <p style={{ margin: '0 0 16px', fontSize: 13, color: '#57534E' }}>
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              padding: '8px 16px',
              background: '#14532D',
              color: '#FBF9F5',
              border: 'none',
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

declare global {
  interface Window {
    __BRIKHONIDON_MOUNTED__?: boolean;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  window.__BRIKHONIDON_MOUNTED__ = true;
  createRoot(rootEl).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}
