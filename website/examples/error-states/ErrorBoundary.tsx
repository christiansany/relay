import React from 'react';

type Props = {
  children: React.ReactNode;
  fallback: (error: Error, retry: () => void) => React.ReactNode;
};

type State = {
  error: Error | null;
};

// An error boundary is a class component that implements
// getDerivedStateFromError. It catches errors thrown while rendering
// its children, including errors thrown by Relay hooks.
export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = {error: null};

  static getDerivedStateFromError(error: Error): State {
    return {error};
  }

  retry = () => {
    // Clearing the error re-renders the children, which retries the read
    // (and the fetch, if the data is no longer available).
    this.setState({error: null});
  };

  render() {
    if (this.state.error != null) {
      return this.props.fallback(this.state.error, this.retry);
    }
    return this.props.children;
  }
}
