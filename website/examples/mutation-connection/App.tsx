import {graphql, useLazyLoadQuery} from 'react-relay';
import StoryComments from './StoryComments';
import type {MutationConnectionAppQuery} from './__generated__/MutationConnectionAppQuery.graphql';

export default function App() {
  const data = useLazyLoadQuery<MutationConnectionAppQuery>(
    graphql`
      query MutationConnectionAppQuery {
        topStory {
          title
          ...MutationConnectionStoryComments_story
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
      <StoryComments story={data.topStory} />
    </div>
  );
}
