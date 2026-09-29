import {useMemo} from 'react';
import {graphql, useLazyLoadQuery, useSubscription} from 'react-relay';
import type {SubscriptionBasicAppQuery} from './__generated__/SubscriptionBasicAppQuery.graphql';
import type {SubscriptionBasicNewStorySubscription} from './__generated__/SubscriptionBasicNewStorySubscription.graphql';
import {server} from '../_shared/relay-environment';

// The in-browser server publishes a new story every few seconds.
server.startStoryTicker(4000);

export default function App() {
  const data = useLazyLoadQuery<SubscriptionBasicAppQuery>(
    graphql`
      query SubscriptionBasicAppQuery {
        newsfeed(first: 3) @connection(key: "SubscriptionBasicApp_newsfeed") {
          __id
          edges {
            node {
              id
              title
              createdAt
              poster {
                name
              }
            }
          }
        }
      }
    `,
    {},
  );

  const connectionId = data.newsfeed.__id;
  const config = useMemo(
    () => ({
      subscription: graphql`
        subscription SubscriptionBasicNewStorySubscription($connections: [ID!]!) {
          newStory {
            node @prependNode(connections: $connections, edgeTypeName: "StoryEdge") {
              id
              title
              createdAt
              poster {
                name
              }
            }
          }
        }
      `,
      variables: {connections: [connectionId]},
    }),
    [connectionId],
  );
  useSubscription<SubscriptionBasicNewStorySubscription>(config);

  return (
    <div className="stack">
      <p className="muted">New stories are pushed by the server every 4 seconds.</p>
      {data.newsfeed.edges.map(edge => (
        <div key={edge.node.id} className="card">
          <strong>{edge.node.title}</strong>
          <div className="muted">
            {edge.node.poster.name} · {new Date(edge.node.createdAt).toLocaleTimeString()}
          </div>
        </div>
      ))}
    </div>
  );
}
