import {useState} from 'react';
import {graphql, useLazyLoadQuery} from 'react-relay';
import type {FetchPoliciesAppQuery} from './__generated__/FetchPoliciesAppQuery.graphql';

type FetchPolicy = 'store-or-network' | 'store-and-network' | 'network-only';

export default function App() {
  const [fetchKey, setFetchKey] = useState(0);
  const [fetchPolicy, setFetchPolicy] = useState<FetchPolicy>('store-or-network');

  const data = useLazyLoadQuery<FetchPoliciesAppQuery>(
    graphql`
      query FetchPoliciesAppQuery {
        topStory {
          title
          createdAt
          likeCount
        }
      }
    `,
    {},
    {fetchKey, fetchPolicy},
  );

  function refetch(policy: FetchPolicy) {
    setFetchPolicy(policy);
    setFetchKey(key => key + 1);
  }

  return (
    <div className="card stack">
      <p className="muted">
        Open the console: the in-browser server logs every network request it receives. Click each
        button a few times and compare how often a request is sent for the same query.
      </p>
      <div className="row">
        <button onClick={() => refetch('store-or-network')}>store-or-network</button>
        <button onClick={() => refetch('store-and-network')}>store-and-network</button>
        <button onClick={() => refetch('network-only')}>network-only</button>
      </div>
      {data.topStory == null ? (
        <p>No stories yet.</p>
      ) : (
        <div className="stack">
          <h2>{data.topStory.title}</h2>
          <p className="muted">
            {data.topStory.likeCount} likes · last read with <code>{fetchPolicy}</code>
          </p>
          <p className="muted">
            created at {new Date(data.topStory.createdAt).toLocaleTimeString()}
          </p>
        </div>
      )}
    </div>
  );
}
