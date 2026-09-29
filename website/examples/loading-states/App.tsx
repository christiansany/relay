import {Suspense, useState} from 'react';
import Story from './Story';
import StoryComments from './StoryComments';

export default function App() {
  const [showComments, setShowComments] = useState(false);
  return (
    <Suspense fallback={<div className="loading">Loading story…</div>}>
      <Story id="story:1" />
      {showComments ? (
        // A nested boundary: the story stays visible while the
        // comments are still loading.
        <Suspense fallback={<div className="loading">Loading comments…</div>}>
          <StoryComments id="story:1" />
        </Suspense>
      ) : (
        <button className="primary" onClick={() => setShowComments(true)}>
          Show comments
        </button>
      )}
    </Suspense>
  );
}
