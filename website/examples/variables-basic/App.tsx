import {Suspense, useDeferredValue, useState} from 'react';
import SearchResults from './SearchResults';

export default function App() {
  const [text, setText] = useState('a');
  // The deferred value lags behind while a new search is in flight, so the
  // previous results stay visible instead of the Suspense fallback.
  const deferredText = useDeferredValue(text);
  const isStale = text !== deferredText;
  return (
    <div className="stack">
      <input
        value={text}
        placeholder="Search people…"
        onChange={e => setText(e.target.value)}
      />
      <Suspense fallback={<div className="loading">Searching…</div>}>
        <div style={{opacity: isStale ? 0.5 : 1}}>
          <SearchResults text={deferredText} />
        </div>
      </Suspense>
    </div>
  );
}
