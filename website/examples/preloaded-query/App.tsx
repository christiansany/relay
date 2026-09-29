import {Suspense} from 'react';
import {graphql, usePreloadedQuery, useQueryLoader} from 'react-relay';
import type {PreloadedQueryAppQuery as QueryType} from './__generated__/PreloadedQueryAppQuery.graphql';

const StoryQuery = graphql`
  query PreloadedQueryAppQuery($id: ID!) {
    story(id: $id) {
      title
      text
      poster {
        name
      }
    }
  }
`;

export default function App() {
  const [queryRef, loadQuery, dispose] = useQueryLoader<QueryType>(StoryQuery);
  return (
    <div className="stack">
      <p>
        The query starts fetching when you click, before the component that
        reads it renders.
      </p>
      <div className="row">
        <button className="primary" onClick={() => loadQuery({id: 'story:1'})}>
          Open story 1
        </button>
        <button onClick={() => loadQuery({id: 'story:3'})}>Open story 3</button>
        <button onClick={dispose} disabled={queryRef == null}>
          Close
        </button>
      </div>
      {queryRef != null ? (
        <Suspense fallback={<div className="loading">Loading story…</div>}>
          <StoryDetails queryRef={queryRef} />
        </Suspense>
      ) : (
        <p className="muted">No story selected.</p>
      )}
    </div>
  );
}

function StoryDetails({queryRef}: {queryRef: any}) {
  const data = usePreloadedQuery<QueryType>(StoryQuery, queryRef);
  if (data.story == null) {
    return <p>Story not found.</p>;
  }
  return (
    <div className="card">
      <h2>{data.story.title}</h2>
      <p className="muted">by {data.story.poster.name}</p>
      <p>{data.story.text}</p>
    </div>
  );
}
