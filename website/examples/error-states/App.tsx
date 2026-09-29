import {Suspense, useState} from 'react';
import ErrorBoundary from './ErrorBoundary';
import Story from './Story';

export default function App() {
  const [id, setId] = useState('story:1');
  return (
    <div className="stack">
      <div className="row">
        <button className="primary" onClick={() => setId('story:1')}>
          Open story 1
        </button>
        <button onClick={() => setId('story:404')}>Open a missing story</button>
      </div>
      {/* The key resets the boundary (and its error) when the id changes. */}
      <ErrorBoundary
        key={id}
        fallback={(error, retry) => (
          <div className="error">
            <strong>Could not load the story:</strong> {error.message}
            <div>
              <button onClick={retry}>Retry</button>
            </div>
          </div>
        )}>
        <Suspense fallback={<div className="loading">Loading story…</div>}>
          <Story id={id} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
