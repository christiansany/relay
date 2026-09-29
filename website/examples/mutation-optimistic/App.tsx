import {graphql, useLazyLoadQuery} from 'react-relay';
import LikeButton from './LikeButton';
import type {MutationOptimisticAppQuery} from './__generated__/MutationOptimisticAppQuery.graphql';

export default function App() {
  const data = useLazyLoadQuery<MutationOptimisticAppQuery>(
    graphql`
      query MutationOptimisticAppQuery {
        topStory {
          title
          ...MutationOptimisticLikeButton_story
        }
      }
    `,
    {},
  );
  if (data.topStory == null) {
    return <p>No stories yet.</p>;
  }
  return (
    <div className="card stack">
      <h2>{data.topStory.title}</h2>
      <p className="muted">
        Click the button: the count changes immediately (optimistic response)
        and is confirmed when the server responds ~600ms later.
      </p>
      <LikeButton story={data.topStory} />
    </div>
  );
}
