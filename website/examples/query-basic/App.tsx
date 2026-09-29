import {graphql, useLazyLoadQuery} from 'react-relay';
import type {QueryBasicAppQuery} from './__generated__/QueryBasicAppQuery.graphql';

export default function App() {
  const data = useLazyLoadQuery<QueryBasicAppQuery>(
    graphql`
      query QueryBasicAppQuery {
        topStory {
          title
          summary
          poster {
            name
          }
        }
      }
    `,
    {},
  );
  const story = data.topStory;
  if (story == null) {
    return <p>No stories yet.</p>;
  }
  return (
    <div className="card">
      <h2>{story.title}</h2>
      <p className="muted">by {story.poster.name}</p>
      <p>{story.summary}</p>
    </div>
  );
}
