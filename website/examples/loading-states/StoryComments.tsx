import {graphql, useLazyLoadQuery} from 'react-relay';
import type {LoadingStatesStoryCommentsQuery} from './__generated__/LoadingStatesStoryCommentsQuery.graphql';

type Props = {
  id: string;
};

export default function StoryComments({id}: Props) {
  const data = useLazyLoadQuery<LoadingStatesStoryCommentsQuery>(
    graphql`
      query LoadingStatesStoryCommentsQuery($id: ID!) {
        story(id: $id) {
          comments(first: 3) {
            edges {
              node {
                id
                text
                author {
                  name
                }
              }
            }
          }
        }
      }
    `,
    {id},
  );
  const edges = data.story?.comments.edges ?? [];
  return (
    <div className="stack">
      {edges.map(edge => (
        <div key={edge.node.id} className="card">
          <strong>{edge.node.author.name}</strong>
          <p>{edge.node.text}</p>
        </div>
      ))}
    </div>
  );
}
