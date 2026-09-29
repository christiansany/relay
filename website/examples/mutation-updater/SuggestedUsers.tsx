import {graphql, useFragment} from 'react-relay';
import FollowButton from './FollowButton';
import type {MutationUpdaterSuggestedUsers_viewer$key} from './__generated__/MutationUpdaterSuggestedUsers_viewer.graphql';

type Props = {
  viewer: MutationUpdaterSuggestedUsers_viewer$key;
};

export default function SuggestedUsers({viewer}: Props) {
  const data = useFragment(
    graphql`
      fragment MutationUpdaterSuggestedUsers_viewer on Viewer {
        suggestedUsers(first: 3) {
          edges {
            node {
              id
              ...MutationUpdaterFollowButton_user
            }
          }
        }
      }
    `,
    viewer,
  );
  return (
    <div className="stack">
      {data.suggestedUsers.edges.map(edge => (
        <div key={edge.node.id} className="card">
          <FollowButton user={edge.node} />
        </div>
      ))}
    </div>
  );
}
