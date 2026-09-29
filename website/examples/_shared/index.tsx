// Sandpack entry point (placed at /index.tsx in the sandbox).
import './_shared/relay-shim';
import './styles.css';
import React, {Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import {RelayEnvironmentProvider} from 'react-relay';
import {environment} from './_shared/relay-environment';
import App from './App';

class ErrorBoundary extends React.Component<{children: React.ReactNode}, {error: Error | null}> {
  state = {error: null as Error | null};
  static getDerivedStateFromError(error: Error) {
    return {error};
  }
  render() {
    if (this.state.error) {
      return (
        <div className="error">
          <strong>Error:</strong> {this.state.error.message}
        </div>
      );
    }
    return this.props.children;
  }
}

const root = createRoot(document.getElementById('root')!);
root.render(
  <RelayEnvironmentProvider environment={environment}>
    <ErrorBoundary>
      <Suspense fallback={<div className="loading">Loading…</div>}>
        <App />
      </Suspense>
    </ErrorBoundary>
  </RelayEnvironmentProvider>,
);
