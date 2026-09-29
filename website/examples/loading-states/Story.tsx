import {graphql, useLazyLoadQuery} from 'react-relay';
import type {LoadingStatesStoryQuery} from './__generated__/LoadingStatesStoryQuery.graphql';

type Props = {
  id: string;
};

export default function Story({id}: Props) {
  // useLazyLoadQuery suspends until the query has been fetched.
  const data = useLazyLoadQuery<LoadingStatesStoryQuery>(
    graphql`
      query LoadingStatesStoryQuery($id: ID!) {
        story(id: $id) {
          title
          text
          poster {
            name
          }
        }
      }
    `,
    {id},
  );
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
