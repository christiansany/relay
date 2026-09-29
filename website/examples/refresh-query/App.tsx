import {Suspense, useState, useTransition} from 'react';
import TopStory from './TopStory';

export default function App() {
  const [fetchKey, setFetchKey] = useState(0);
  const [isPending, startTransition] = useTransition();

  function refresh() {
    // A new fetchKey makes useLazyLoadQuery re-evaluate the query; the
    // 'network-only' fetch policy inside TopStory makes it hit the server.
    // The transition keeps the current story visible while it loads.
    startTransition(() => {
      setFetchKey(key => key + 1);
    });
  }

  return (
    <div className="stack">
      <div className="row">
        <button className="primary" onClick={refresh} disabled={isPending}>
          {isPending ? 'Refreshing…' : 'Refresh'}
        </button>
        <span className="muted">Fetched {fetchKey + 1} time(s). Watch the console.</span>
      </div>
      <Suspense fallback={<div className="loading">Loading story…</div>}>
        <TopStory fetchKey={fetchKey} />
      </Suspense>
    </div>
  );
}
