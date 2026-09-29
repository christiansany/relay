import {graphql, useLazyLoadQuery} from 'react-relay';
import Story from './Story';
import type {FragmentsBasicAppQuery} from './__generated__/FragmentsBasicAppQuery.graphql';

export default function App() {
  const data = useLazyLoadQuery<FragmentsBasicAppQuery>(
    graphql`
      query FragmentsBasicAppQuery {
        topStory {
          ...FragmentsBasicStory_story
        }
      }
    `,
    {},
  );
  if (data.topStory == null) {
    return <p>No stories yet.</p>;
  }
  return <Story story={data.topStory} />;
}
